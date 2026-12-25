// Serverless High-Accuracy Translation Proxy for Vercel (/api/translate)
// Uses Google Neural Translate (dict-chrome-ex) + bilingual dictionary metadata,
// with MyMemory quality-filtered fallback. Supports EN <-> VI up to ~12,000 chars.

const CORR_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

function cleanInputForTranslate(text) {
  return String(text || "")
    .replace(/\r\n/g, "\n")
    // Rejoin hyphenated line wraps from scanned PDFs/images
    .replace(/([A-Za-z])-\n([A-Za-z])/g, "$1$2")
    .trim();
}

function splitSentenceChunks(text, maxChars = 900) {
  const paragraphs = cleanInputForTranslate(text).split(/\n{2,}/);
  const chunks = [];

  for (let pIdx = 0; pIdx < paragraphs.length; pIdx += 1) {
    // Collapse single line breaks inside the same paragraph so sentences translate naturally
    const para = paragraphs[pIdx].replace(/\n+/g, " ").replace(/\s{2,}/g, " ").trim();
    if (!para) continue;

    if (para.length <= maxChars) {
      chunks.push({ text: para, newPara: pIdx < paragraphs.length - 1 });
      continue;
    }

    const sentences = para.match(/[^.!?]+(?:[.!?]+["')\]]*|$)/g) || [para];
    let buf = "";

    for (const sent of sentences) {
      const s = sent.trim();
      if (!s) continue;
      if (s.length > maxChars) {
        if (buf) {
          chunks.push({ text: buf, newPara: false });
          buf = "";
        }
        let rest = s;
        while (rest.length > maxChars) {
          let cut = rest.lastIndexOf(", ", maxChars);
          if (cut < 120) cut = rest.lastIndexOf(" ", maxChars);
          if (cut < 60) cut = maxChars;
          chunks.push({ text: rest.slice(0, cut + 1).trim(), newPara: false });
          rest = rest.slice(cut + 1).trim();
        }
        if (rest) buf = rest;
      } else if ((buf + " " + s).trim().length > maxChars) {
        if (buf) chunks.push({ text: buf, newPara: false });
        buf = s;
      } else {
        buf = buf ? `${buf} ${s}` : s;
      }
    }

    if (buf) {
      chunks.push({ text: buf, newPara: pIdx < paragraphs.length - 1 });
    }
  }

  return chunks;
}

function parseGoogleDictPayload(data) {
  let text = "";
  let phonetic = "";
  if (Array.isArray(data?.[0])) {
    for (const part of data[0]) {
      if (Array.isArray(part) && typeof part[0] === "string") {
        text += part[0];
      } else if (Array.isArray(part) && !part[0] && typeof part[3] === "string" && !phonetic) {
        phonetic = part[3].trim();
      }
    }
  }

  const dictEntries = [];
  const matches = [];
  if (Array.isArray(data?.[1])) {
    for (const group of data[1]) {
      if (!Array.isArray(group)) continue;
      const pos = String(group[0] || "").trim();
      const terms = Array.isArray(group[1]) ? group[1].map((x) => String(x || "").trim()).filter(Boolean) : [];
      if (terms.length) {
        dictEntries.push({ pos, terms: terms.slice(0, 6) });
        matches.push(...terms);
      }
    }
  }

  const definitions = [];
  if (Array.isArray(data?.[12])) {
    for (const dGroup of data[12]) {
      const pos = String(dGroup?.[0] || "").trim();
      const defs = Array.isArray(dGroup?.[1]) ? dGroup[1] : [];
      for (const item of defs.slice(0, 2)) {
        if (item?.[0]) {
          definitions.push({
            pos,
            definition: String(item[0]).trim(),
            example: item[2] ? String(item[2]).trim() : ""
          });
        }
      }
    }
  }

  const examples = [];
  if (Array.isArray(data?.[13]?.[0])) {
    for (const ex of data[13][0].slice(0, 3)) {
      if (ex?.[0]) {
        examples.push(String(ex[0]).replace(/<\/?b>/gi, "").trim());
      }
    }
  }

  return {
    text: text.trim(),
    detectedLang: typeof data?.[2] === "string" ? data[2] : "",
    phonetic,
    dictEntries,
    definitions,
    examples,
    matches: Array.from(new Set(matches)).slice(0, 8)
  };
}

async function translateViaGoogle(chunkText, sl, tl) {
  const url =
    `https://translate.googleapis.com/translate_a/single?client=dict-chrome-ex` +
    `&sl=${encodeURIComponent(sl)}&tl=${encodeURIComponent(tl)}` +
    `&dt=t&dt=bd&dt=rm&dt=md&dt=ex&q=${encodeURIComponent(chunkText)}`;
  const upstream = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0" }
  });
  if (!upstream.ok) {
    throw new Error(`Google upstream ${upstream.status}`);
  }
  const data = await upstream.json();
  const parsed = parseGoogleDictPayload(data);
  if (!parsed.text) throw new Error("Empty Google translation");
  return parsed;
}

async function translateViaMyMemory(chunkText, sl, tl) {
  const pair = `${sl === "auto" ? "en" : sl}|${tl}`;
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(chunkText)}&langpair=${encodeURIComponent(pair)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`MyMemory ${res.status}`);
  const data = await res.json();
  const rawMain = String(data?.responseData?.translatedText || "").trim();
  const candidates = Array.isArray(data?.matches)
    ? data.matches
        .map((m) => ({
          text: String(m?.translation || "").trim(),
          score: Number(m?.match || 0),
          quality: Number(m?.quality || 0)
        }))
        .filter((m) => m.text && !/MYMEMORY WARNING/i.test(m.text))
        .sort((a, b) => b.quality - a.quality || b.score - a.score)
    : [];
  let chosen = rawMain;
  if (!chosen || /MYMEMORY WARNING/i.test(chosen)) {
    chosen = candidates[0]?.text || "";
  }
  return {
    text: chosen,
    detectedLang: sl,
    phonetic: "",
    dictEntries: [],
    definitions: [],
    examples: [],
    matches: candidates.map((c) => c.text).slice(0, 6)
  };
}

export default async function handler(req, res) {
  Object.entries(CORR_HEADERS).forEach(([k, v]) => res.setHeader(k, v));

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const text = String(body.text || "").trim();
    const source = String(body.source || "auto");
    const target = String(body.target || "vi");

    if (!text) {
      return res.status(400).json({ error: "Missing text" });
    }
    if (text.length > 15000) {
      return res.status(400).json({ error: "Text too long (max 15000 chars)" });
    }

    const chunks = splitSentenceChunks(text, 900);
    const outParts = [];
    let meta = {
      detectedLang: source,
      phonetic: "",
      dictEntries: [],
      definitions: [],
      examples: [],
      matches: []
    };
    let provider = "google-neural";

    for (let i = 0; i < chunks.length; i += 1) {
      const ch = chunks[i];
      let resChunk = null;
      try {
        resChunk = await translateViaGoogle(ch.text, source, target);
      } catch {
        provider = "mymemory";
        resChunk = await translateViaMyMemory(ch.text, source, target);
      }
      if (i === 0 && resChunk) {
        meta = {
          detectedLang: resChunk.detectedLang || source,
          phonetic: resChunk.phonetic || "",
          dictEntries: resChunk.dictEntries || [],
          definitions: resChunk.definitions || [],
          examples: resChunk.examples || [],
          matches: resChunk.matches || []
        };
      }
      outParts.push((resChunk?.text || "") + (ch.newPara ? "\n\n" : " "));
    }

    const translation = outParts
      .join("")
      .replace(/[ \t]+([,.!?;:])/g, "$1")
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    if (!translation) {
      return res.status(502).json({ error: "Translation upstream unavailable" });
    }

    return res.status(200).json({
      translation,
      provider,
      ...meta
    });
  } catch (err) {
    return res.status(500).json({ error: err?.message || "Server error" });
  }
}
