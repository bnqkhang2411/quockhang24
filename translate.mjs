/**
 * Vercel Serverless Function: Server-side translation endpoint (zero browser CORS).
 * Translates English <-> Vietnamese text chunks via Google Translate with MyMemory fallback.
 */
function hasVietnameseChars(text) {
  return /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(
    text || ""
  );
}

function splitChunks(text, maxLen = 1400) {
  const cleaned = String(text || "").replace(/\r\n/g, "\n").trim();
  if (!cleaned) return [];
  const paragraphs = cleaned.split(/\n+/);
  const chunks = [];
  for (const p of paragraphs) {
    let rest = p.trim();
    if (!rest) continue;
    while (rest.length > maxLen) {
      let cut = rest.lastIndexOf(". ", maxLen);
      if (cut < 200) cut = rest.lastIndexOf(" ", maxLen);
      if (cut < 100) cut = maxLen;
      chunks.push(rest.slice(0, cut + 1).trim());
      rest = rest.slice(cut + 1).trim();
    }
    if (rest) chunks.push(rest);
  }
  return chunks;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const rawText = String(body?.text || "").trim();
    const reqSource = String(body?.source || "auto");
    const target = body?.target === "en" ? "en" : "vi";

    if (!rawText) {
      return Response.json({ error: "Empty text" }, { status: 400 });
    }

    const detectedSource =
      reqSource === "auto" ? (hasVietnameseChars(rawText) ? "vi" : "en") : reqSource;
    const finalTarget = reqSource === "auto" ? (detectedSource === "vi" ? "en" : "vi") : target;

    const chunks = splitChunks(rawText, 1200);
    const translatedParts = [];
    let matches = [];
    let provider = "google";

    for (const chunk of chunks) {
      let chunkOut = "";
      try {
        const gUrl =
          `https://translate.googleapis.com/translate_a/single?client=gtx` +
          `&sl=${encodeURIComponent(detectedSource)}&tl=${encodeURIComponent(finalTarget)}&dt=t&q=${encodeURIComponent(chunk)}`;
        const gRes = await fetch(gUrl);
        if (gRes.ok) {
          const gData = await gRes.json();
          if (Array.isArray(gData?.[0])) {
            chunkOut = gData[0].map((seg) => (Array.isArray(seg) ? seg[0] || "" : "")).join("");
          }
        }
      } catch {
        // Fallback to MyMemory below
      }

      if (!chunkOut) {
        provider = "mymemory";
        const subChunks = splitChunks(chunk, 400);
        const subOut = [];
        for (const sub of subChunks) {
          const mUrl =
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(sub)}` +
            `&langpair=${encodeURIComponent(`${detectedSource}|${finalTarget}`)}`;
          const mRes = await fetch(mUrl);
          if (!mRes.ok) throw new Error("Translation upstream failed");
          const mData = await mRes.json();
          if (mData?.responseData?.translatedText) {
            subOut.push(mData.responseData.translatedText);
          }
          if (!matches.length && Array.isArray(mData?.matches)) {
            matches = mData.matches
              .map((m) => String(m.translation || "").trim())
              .filter(Boolean)
              .slice(0, 5);
          }
        }
        chunkOut = subOut.join(" ");
      }

      translatedParts.push(chunkOut.trim());
    }

    return Response.json({
      translation: translatedParts.join("\n\n"),
      detectedSource,
      target: finalTarget,
      provider,
      matches
    });
  } catch (err) {
    console.error("Translate route error:", err);
    return Response.json({ error: "Translation failed" }, { status: 500 });
  }
}
