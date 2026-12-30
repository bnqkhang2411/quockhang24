// Serverless Two-Way Cloud Workspace Sync for Phone <-> Laptop (/api/sync)
// Supports deterministic Last-Write-Wins (LWW) + deletion tombstone merging across:
//   1. Upstash Redis / Vercel KV REST (UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN)
//   2. Vercel Blob (BLOB_READ_WRITE_TOKEN via @vercel/blob, supporting private or public stores)
// Gracefully reports { configured: false } when cloud storage env vars are not yet connected.

const DEFAULT_SYNC_ROOM = "quockhang-workspace";
const MAX_TASKS = 600;
const MAX_EXPENSES = 1200;
const MAX_TOMBSTONES = 500;

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "no-store, max-age=0"
};

export function normalizeSyncRoom(raw) {
  const cleaned = String(raw || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return cleaned.length >= 2 ? cleaned : DEFAULT_SYNC_ROOM;
}

function toTimestamp(val) {
  const n = Number(val);
  return Number.isFinite(n) && n > 0 ? Math.round(n) : 0;
}

function sanitizeDeletedMap(rawMap) {
  if (!rawMap || typeof rawMap !== "object" || Array.isArray(rawMap)) return {};
  const entries = [];
  for (const [key, val] of Object.entries(rawMap)) {
    const id = String(key || "").trim().slice(0, 120);
    const ts = toTimestamp(val);
    if (id && ts > 0) entries.push([id, ts]);
  }
  entries.sort((a, b) => b[1] - a[1]);
  return Object.fromEntries(entries.slice(0, MAX_TOMBSTONES));
}

export function sanitizeTask(raw) {
  if (!raw || typeof raw !== "object") return null;
  const id = String(raw.id || "").trim().slice(0, 120);
  const title = String(raw.title || "").trim().slice(0, 300);
  if (!id || !title) return null;
  const createdAt = toTimestamp(raw.createdAt);
  let updatedAt = toTimestamp(raw.updatedAt);
  if (!updatedAt && createdAt && !id.startsWith("seed-")) {
    updatedAt = createdAt;
  }
  return {
    id,
    title,
    horizon: String(raw.horizon || "upcoming-weeks").slice(0, 32),
    priority: ["high", "medium", "low"].includes(raw.priority) ? raw.priority : "medium",
    date: String(raw.date || "").slice(0, 20),
    time: String(raw.time || "").slice(0, 16),
    category: String(raw.category || "personal").slice(0, 32),
    notes: String(raw.notes || "").slice(0, 1500),
    done: Boolean(raw.done),
    createdAt: createdAt || (id.startsWith("seed-") ? 1700000000000 : updatedAt || Date.now()),
    updatedAt
  };
}

export function sanitizeExpense(raw) {
  if (!raw || typeof raw !== "object") return null;
  const id = String(raw.id || "").trim().slice(0, 120);
  const title = String(raw.title || "").trim().slice(0, 240);
  const amount = Math.round(Number(raw.amount) || 0);
  if (!id || !title || amount <= 0) return null;
  const createdAt = toTimestamp(raw.createdAt);
  const updatedAt = toTimestamp(raw.updatedAt) || createdAt;
  return {
    id,
    type: raw.type === "income" ? "income" : "expense",
    amount,
    title,
    date: String(raw.date || "").slice(0, 20),
    category: String(raw.category || "other").slice(0, 32),
    method: String(raw.method || "transfer").slice(0, 32),
    note: String(raw.note || "").slice(0, 600),
    createdAt: createdAt || updatedAt || Date.now(),
    updatedAt
  };
}

export function sanitizeWorkspaceState(raw) {
  if (!raw || typeof raw !== "object") {
    return {
      version: 1,
      updatedAt: 0,
      tasks: null,
      deletedTasks: {},
      focusGoal: "",
      focusUpdatedAt: 0,
      expenses: null,
      deletedExpenses: {},
      monthlyBudget: 0,
      budgetUpdatedAt: 0
    };
  }

  const tasks = Array.isArray(raw.tasks)
    ? raw.tasks.map(sanitizeTask).filter(Boolean).slice(0, MAX_TASKS)
    : null;

  const expenses = Array.isArray(raw.expenses)
    ? raw.expenses.map(sanitizeExpense).filter(Boolean).slice(0, MAX_EXPENSES)
    : null;

  const monthlyBudget = Math.max(0, Math.round(Number(raw.monthlyBudget) || 0));

  return {
    version: 1,
    updatedAt: toTimestamp(raw.updatedAt),
    tasks,
    deletedTasks: sanitizeDeletedMap(raw.deletedTasks),
    focusGoal: typeof raw.focusGoal === "string" ? raw.focusGoal.slice(0, 400) : "",
    focusUpdatedAt: toTimestamp(raw.focusUpdatedAt),
    expenses,
    deletedExpenses: sanitizeDeletedMap(raw.deletedExpenses),
    monthlyBudget,
    budgetUpdatedAt: toTimestamp(raw.budgetUpdatedAt)
  };
}

function itemFreshness(item) {
  if (!item) return 0;
  return Math.max(toTimestamp(item.updatedAt), item.id?.startsWith("seed-") ? 0 : toTimestamp(item.createdAt));
}

function mergeRecordCollection(itemsA, delMapA, itemsB, delMapB, maxItems) {
  const mapA = new Map((Array.isArray(itemsA) ? itemsA : []).map((x) => [x.id, x]));
  const mapB = new Map((Array.isArray(itemsB) ? itemsB : []).map((x) => [x.id, x]));
  const allIds = new Set([
    ...mapA.keys(),
    ...mapB.keys(),
    ...Object.keys(delMapA || {}),
    ...Object.keys(delMapB || {})
  ]);

  const mergedItems = [];
  const mergedDeleted = {};

  for (const id of allIds) {
    const itemA = mapA.get(id) || null;
    const itemB = mapB.get(id) || null;
    const timeA = itemFreshness(itemA);
    const timeB = itemFreshness(itemB);
    const bestItem = !itemA ? itemB : !itemB ? itemA : timeB > timeA ? itemB : itemA;
    const bestTime = Math.max(timeA, timeB);
    const delTime = Math.max(toTimestamp(delMapA?.[id]), toTimestamp(delMapB?.[id]));

    if (delTime > 0 && (!bestItem || delTime >= bestTime)) {
      mergedDeleted[id] = delTime;
    } else if (bestItem) {
      mergedItems.push(bestItem);
    }
  }

  mergedItems.sort((a, b) => (toTimestamp(b.createdAt) || 0) - (toTimestamp(a.createdAt) || 0));

  return {
    items: mergedItems.slice(0, maxItems),
    deleted: sanitizeDeletedMap(mergedDeleted)
  };
}

export function mergeWorkspaceStates(baseRaw, incomingRaw) {
  const base = sanitizeWorkspaceState(baseRaw);
  const inc = sanitizeWorkspaceState(incomingRaw);

  const hasAnyBase =
    base.tasks !== null ||
    base.expenses !== null ||
    base.focusUpdatedAt > 0 ||
    base.budgetUpdatedAt > 0 ||
    Object.keys(base.deletedTasks).length > 0 ||
    Object.keys(base.deletedExpenses).length > 0;

  if (!hasAnyBase) {
    return {
      ...inc,
      tasks: inc.tasks || [],
      expenses: inc.expenses || [],
      updatedAt: Math.max(inc.updatedAt, Date.now())
    };
  }

  const tasksMerged = mergeRecordCollection(
    base.tasks || [],
    base.deletedTasks,
    inc.tasks || [],
    inc.deletedTasks,
    MAX_TASKS
  );

  const expensesMerged = mergeRecordCollection(
    base.expenses || [],
    base.deletedExpenses,
    inc.expenses || [],
    inc.deletedExpenses,
    MAX_EXPENSES
  );

  let focusGoal = base.focusGoal;
  let focusUpdatedAt = base.focusUpdatedAt;
  if (inc.focusUpdatedAt > base.focusUpdatedAt || (inc.focusUpdatedAt === base.focusUpdatedAt && !focusGoal && inc.focusGoal)) {
    focusGoal = inc.focusGoal;
    focusUpdatedAt = inc.focusUpdatedAt;
  }

  let monthlyBudget = base.monthlyBudget;
  let budgetUpdatedAt = base.budgetUpdatedAt;
  if (inc.budgetUpdatedAt > base.budgetUpdatedAt) {
    monthlyBudget = inc.monthlyBudget;
    budgetUpdatedAt = inc.budgetUpdatedAt;
  }

  return {
    version: 1,
    updatedAt: Math.max(base.updatedAt, inc.updatedAt, Date.now()),
    tasks: tasksMerged.items,
    deletedTasks: tasksMerged.deleted,
    focusGoal,
    focusUpdatedAt,
    expenses: expensesMerged.items,
    deletedExpenses: expensesMerged.deleted,
    monthlyBudget,
    budgetUpdatedAt
  };
}

// =========================================================
// STORAGE DRIVERS (Upstash Redis REST / Vercel Blob)
// =========================================================
function getUpstashConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
  if (url && token) {
    return { provider: "upstash-redis", url: url.replace(/\/+$/, ""), token };
  }
  return null;
}

async function upstashCommand(cfg, cmdArray) {
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(cmdArray)
  });
  if (!res.ok) {
    throw new Error(`Upstash HTTP ${res.status}`);
  }
  return res.json();
}

let cachedBlobAccess = process.env.SYNC_BLOB_ACCESS === "public" ? "public" : "private";

async function blobRead(room) {
  const { get } = await import("@vercel/blob");
  const pathname = `sync/${room}.json`;
  const order = cachedBlobAccess === "public" ? ["public", "private"] : ["private", "public"];

  for (const access of order) {
    try {
      const result = await get(pathname, { access, useCache: false });
      cachedBlobAccess = access;
      if (!result || result.statusCode !== 200 || !result.stream) return null;
      const text = await new Response(result.stream).text();
      return text ? JSON.parse(text) : null;
    } catch (err) {
      const msg = String(err?.message || "");
      const errName = String(err?.name || "");
      if (errName === "BlobNotFoundError" || /does not exist|not found|404/i.test(msg)) return null;
      if (errName === "BlobAccessError" || /public|private|access/i.test(msg)) continue;
      throw err;
    }
  }
  return null;
}

async function blobWrite(room, state) {
  const { put } = await import("@vercel/blob");
  const pathname = `sync/${room}.json`;
  const payload = JSON.stringify(state);
  const order = cachedBlobAccess === "public" ? ["public", "private"] : ["private", "public"];

  let lastErr = null;
  for (const access of order) {
    try {
      await put(pathname, payload, {
        access,
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: "application/json"
      });
      cachedBlobAccess = access;
      return;
    } catch (err) {
      lastErr = err;
      const msg = String(err?.message || "");
      if (/public|private|access/i.test(msg)) continue;
      throw err;
    }
  }
  throw lastErr || new Error("Blob write failed");
}

function getStorageDriver() {
  const upstash = getUpstashConfig();
  if (upstash) {
    const keyFor = (room) => `qk_portfolio_sync:${room}`;
    return {
      provider: upstash.provider,
      async read(room) {
        const data = await upstashCommand(upstash, ["GET", keyFor(room)]);
        if (!data?.result) return null;
        return typeof data.result === "string" ? JSON.parse(data.result) : data.result;
      },
      async write(room, state) {
        await upstashCommand(upstash, ["SET", keyFor(room), JSON.stringify(state)]);
      }
    };
  }

  if (process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID) {
    return {
      provider: "vercel-blob",
      read: blobRead,
      write: blobWrite
    };
  }

  return null;
}

async function readRequestJsonBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === "string") {
      return req.body.trim() ? JSON.parse(req.body) : {};
    }
    if (typeof req.body === "object") {
      return req.body;
    }
  }
  if (typeof req.on === "function") {
    const rawText = await new Promise((resolve, reject) => {
      const chunks = [];
      let total = 0;
      req.on("data", (chunk) => {
        total += chunk.length;
        if (total > 4 * 1024 * 1024) {
          reject(new Error("Payload too large"));
          return;
        }
        chunks.push(chunk);
      });
      req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
      req.on("error", reject);
    });
    return rawText.trim() ? JSON.parse(rawText) : {};
  }
  return {};
}

export default async function handler(req, res) {
  Object.entries(CORS_HEADERS).forEach(([k, v]) => res.setHeader(k, v));

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const driver = getStorageDriver();
  if (!driver) {
    return res.status(200).json({
      ok: false,
      configured: false,
      reason: "no_cloud_storage"
    });
  }

  try {
    const reqUrl = new URL(String(req.url || "/"), "http://localhost");
    if (req.method === "GET") {
      const room = normalizeSyncRoom(req.query?.room || reqUrl.searchParams.get("room"));
      const existing = await driver.read(room);
      return res.status(200).json({
        ok: true,
        configured: true,
        provider: driver.provider,
        room,
        empty: !existing,
        state: existing ? sanitizeWorkspaceState(existing) : null
      });
    }

    if (req.method === "POST") {
      const body = await readRequestJsonBody(req);
      const room = normalizeSyncRoom(body.room || req.query?.room || reqUrl.searchParams.get("room"));
      const clientState = sanitizeWorkspaceState(body.state || {});
      const existingRaw = await driver.read(room);
      const merged = mergeWorkspaceStates(existingRaw, clientState);
      await driver.write(room, merged);

      return res.status(200).json({
        ok: true,
        configured: true,
        provider: driver.provider,
        room,
        syncedAt: merged.updatedAt,
        state: merged
      });
    }

    return res.status(405).json({ ok: false, error: "Method not allowed" });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      configured: true,
      error: err?.message || "Sync server error"
    });
  }
}
