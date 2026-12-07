/**
 * Model power rankings + OpenRouter reference prices.
 *
 * Windsurf publishes credits-per-prompt but no benchmarks, and its per-1M
 * "extra usage" prices only apply beyond your plan's credit allowance.
 * OpenRouter's public /api/v1/models (no key needed) carries both:
 *   benchmarks.artificial_analysis { intelligence_index, coding_index } (0-100)
 *   pricing.prompt / pricing.completion (USD per token — multiply by 1M)
 *
 * At proxy startup we fetch OR once, cache for RANKS_TTL_MS, and use it for
 * the `recommend` CLI command (best power-per-buck right now). The mapping
 * below is manual because Windsurf uids are Cognition-internal; new models
 * simply show up with no rank until the table is extended.
 */
import * as fs from "fs";
import * as path from "path";
import { blendedPricePer1M } from "./costs";

export interface OrModelInfo {
  orId: string;
  /** Artificial Analysis power score 0-100: coding_index ?? intelligence_index. */
  score?: number;
  /** USD per 1M input tokens on OpenRouter (reference "real market" price). */
  inputPer1M?: number;
  /** USD per 1M output tokens on OpenRouter. */
  outputPer1M?: number;
  /** OR release timestamp (epoch seconds) — powers the AGE column. */
  created?: number;
  /** First sentence of OpenRouter's description. */
  description?: string;
}

const OR_MODELS_URL = "https://openrouter.ai/api/v1/models";
const RANKS_FETCH_TIMEOUT_MS = 10_000;
export const RANKS_TTL_MS = 12 * 60 * 60 * 1000;

/** Windsurf model_uid base → OpenRouter id. `:variant`/`-fast` suffixes and
 *  effort levels (-low/-medium/-high/…) don't change the underlying model,
 *  so variants map to the same OR entry. Extend as Cognition adds models. */
const WINDSURF_TO_OR: Record<string, string> = {
  // Anthropic
  "claude-opus-5-5": "anthropic/claude-opus-5.5",
  "claude-sonnet-5-5": "anthropic/claude-sonnet-5.5",
  "claude-haiku-5-5": "anthropic/claude-haiku-5.5",
  "claude-fable-5-2": "anthropic/claude-fable-5.2",
  "claude-fable-5-1": "anthropic/claude-fable-5.1",
  "claude-5-fable": "anthropic/claude-fable-5.1",
  "claude-opus-5": "anthropic/claude-opus-5",
  "claude-sonnet-5": "anthropic/claude-sonnet-5",
  "claude-opus-4-8": "anthropic/claude-opus-4.8",
  "claude-opus-4-7": "anthropic/claude-opus-4.7",
  "claude-opus-4-6": "anthropic/claude-opus-4.6",
  "claude-sonnet-4-6": "anthropic/claude-sonnet-4.6",
  "claude-opus-4-5": "anthropic/claude-opus-4.5",
  "claude-4-5-opus": "anthropic/claude-opus-4.5", // legacy MODEL_CLAUDE_4_5_OPUS(_THINKING)
  // OpenAI
  "gpt-6-2-astra": "openai/gpt-6.2-astra",
  "gpt-6-2-sol": "openai/gpt-6.2-sol",
  "gpt-6-1-sol": "openai/gpt-6.1-sol",
  "gpt-6-1-terra": "openai/gpt-6.1-terra",
  "gpt-6-astra": "openai/gpt-6-astra",
  "gpt-6-sol": "openai/gpt-6-sol",
  "gpt-6-luna": "openai/gpt-6-luna",
  "gpt-5-5": "openai/gpt-5.5",
  "gpt-5-4-mini": "openai/gpt-5.4-mini",
  "gpt-5-4": "openai/gpt-5.4",
  "gpt-5-3-codex": "openai/gpt-5.3-codex",
  "gpt-5-2-codex": "openai/gpt-5.2-codex",
  "gpt-5-2": "openai/gpt-5.2", // legacy MODEL_GPT_5_2_*
  "gpt-oss-120b": "openai/gpt-oss-120b",
  // Google
  "gemini-4-neon": "google/gemini-4-neon",
  "gemini-4-carbon": "google/gemini-4-carbon",
  "gemini-4-argon": "google/gemini-4-argon",
  "gemini-4-hydrogen": "google/gemini-4-hydrogen",
  "gemini-3-8-flash": "google/gemini-3.8-flash",
  "gemini-3-7-flash": "google/gemini-3.8-flash", // closest tracked sibling
  "gemini-3-6-flash": "google/gemini-3.5-flash",
  "gemini-3-5-flash": "google/gemini-3.5-flash",
  "gemini-3-1-pro": "google/gemini-3.1-pro-preview",
  "gemini-3-0-flash": "google/gemini-3-flash-preview", // legacy MODEL_GOOGLE_GEMINI_3_0_FLASH_*
  "google-gemini-3-0-flash": "google/gemini-3-flash-preview",
  "google-gemini-2-5-pro": "google/gemini-2.5-pro",
  // Z.AI / Moonshot / xAI / DeepSeek / NVIDIA / Meta
  "glm-5-3-flash": "z-ai/glm-5.3-flash",
  "glm-5-3": "z-ai/glm-5.3",
  "glm-5-2": "z-ai/glm-5.2",
  "kimi-k3-1-pro": "moonshotai/kimi-k3.1-pro",
  "kimi-k3": "moonshotai/kimi-k3",
  "kimi-k2-6": "moonshotai/kimi-k2.6",
  "kimi-k2-7": "moonshotai/kimi-k2.7-code",
  "grok-4-5": "x-ai/grok-4.5",
  "grok-4-6": "x-ai/grok-4.6",
  "grok-4-7": "x-ai/grok-4.7",
  "xai-grok-3": "x-ai/grok-4.5", // legacy MODEL_XAI_GROK_3: not on OR, closest tracked
  "xai-grok-3-mini": "x-ai/grok-4.5",
  "muse-wonder-1-0": "meta/muse-wonder",
  "deepseek-v4-1-flash-1017": "deepseek/deepseek-v4.1-flash-1017",
  "deepseek-v4-1-flash": "deepseek/deepseek-v4.1-flash-1017",
  "deepseek-v4-flash": "deepseek/deepseek-v4-flash-0731",
  "deepseek-v4-pro": "deepseek/deepseek-v4-pro-0813",
  "nemotron-3-5-super": "nvidia/nemotron-3.5-super-vl",
  "nemotron-3-5-lightning": "nvidia/nemotron-3.5-lightning",
  "nemotron-3-ultra": "nvidia/nemotron-3-ultra-550b-a55b",
  // OpenAI legacy (MODEL_CHAT_O3*, MODEL_CHAT_GPT_4*, gpt-4.1)
  "chat-o3": "openai/o3",
  "chat-gpt-4-1": "openai/gpt-4.1",
  "chat-gpt-4-1-2025-04-14": "openai/gpt-4.1",
  "chat-gpt-4o": "openai/gpt-4o-2024-08-06",
  "chat-gpt-4o-2024-08-06": "openai/gpt-4o-2024-08-06",
};

interface OrCatalog {
  byId: Map<string, OrModelInfo>;
  fetchedAt: number;
}

let cached: OrCatalog | null = null;
let inFlight: Promise<OrCatalog | null> | null = null;

interface OrRawModel {
  id: string;
  created?: number;
  description?: string;
  pricing?: { prompt?: string; completion?: string };
  benchmarks?: {
    artificial_analysis?: { intelligence_index?: number; coding_index?: number };
  };
}

async function fetchOrCatalog(): Promise<OrCatalog> {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(new Error("OpenRouter fetch timeout")), RANKS_FETCH_TIMEOUT_MS);
  let resp: Response;
  try {
    resp = await fetch(OR_MODELS_URL, {
      signal: ac.signal,
      headers: { "User-Agent": "windsurf-openai-proxy (github.com/ploginoff/windsurf-openai-proxy)" },
    });
  } finally {
    clearTimeout(timer);
  }
  if (!resp.ok) throw new Error(`OpenRouter HTTP ${resp.status}`);
  const json = (await resp.json()) as { data?: OrRawModel[] };
  const byId = new Map<string, OrModelInfo>();
  for (const m of json.data ?? []) {
    if (m.id.includes(":")) continue; // skip :batch / :free variants
    const aa = m.benchmarks?.artificial_analysis;
    const score = aa?.coding_index ?? aa?.intelligence_index;
    const inputPer1M = m.pricing?.prompt !== undefined ? Number(m.pricing.prompt) * 1_000_000 : undefined;
    const outputPer1M = m.pricing?.completion !== undefined ? Number(m.pricing.completion) * 1_000_000 : undefined;
    byId.set(m.id, {
      orId: m.id,
      score: score !== undefined && !Number.isNaN(score) ? score : undefined,
      inputPer1M: inputPer1M !== undefined && !Number.isNaN(inputPer1M) ? inputPer1M : undefined,
      outputPer1M: outputPer1M !== undefined && !Number.isNaN(outputPer1M) ? outputPer1M : undefined,
      created: typeof m.created === "number" ? m.created : undefined,
      description: typeof m.description === "string" && m.description.length > 0
        ? m.description.split(". ")[0]
        : undefined,
    });
  }
  return { byId, fetchedAt: Date.now() };
}

/** Live OpenRouter catalog (cached RANKS_TTL_MS). Null if unreachable. */
export async function getOrCatalog(): Promise<OrCatalog | null> {
  if (cached && Date.now() - cached.fetchedAt < RANKS_TTL_MS) return cached;
  if (inFlight) return inFlight;
  const promise = fetchOrCatalog().then(
    (r) => { cached = r; return r; },
    () => null, // network fail → no ranks this run, graceful
  );
  inFlight = promise;
  try { return await promise; } finally { if (inFlight === promise) inFlight = null; }
}

/** Map a Windsurf model_uid (with any effort/variant suffix) to OR info. */
export async function lookupOrInfo(uid: string): Promise<OrModelInfo | null> {
  const or = await getOrCatalog();
  if (!or) return null;
  const orId = WINDSURF_TO_OR[baseUid(uid)];
  if (!orId) return null;
  return or.byId.get(orId) ?? null;
}

// ----------------------------------------------------------------------------
// Release dates for models with no OpenRouter counterpart (SWE line).
// Epoch seconds, from Windsurf's "Free through …" promo announcements.
// ----------------------------------------------------------------------------

const MANUAL_CREATED: Record<string, number> = {
  "swe-2-1": Math.floor(new Date("2026-11-01").getTime() / 1000),
  "swe-2-1-lightning": Math.floor(new Date("2026-11-01").getTime() / 1000),
  "swe-2": Math.floor(new Date("2026-08-25").getTime() / 1000),
  "swe-2-lightning": Math.floor(new Date("2026-08-25").getTime() / 1000),
  "swe-2-flash": Math.floor(new Date("2026-10-15").getTime() / 1000),
  "swe-2-flash-lightning": Math.floor(new Date("2026-10-15").getTime() / 1000),
  "swe-1-7": Math.floor(new Date("2026-03-15").getTime() / 1000),
  "swe-1-7-lightning": Math.floor(new Date("2026-03-15").getTime() / 1000),
  "swe-1-6": Math.floor(new Date("2026-02-10").getTime() / 1000),
};

export function manualCreated(uid: string): number | undefined {
  return MANUAL_CREATED[baseUid(uid)];
}

/** Strip Windsurf suffixes: effort levels, -fast, :variant, -1m, legacy prefixes. */
export function baseUid(uid: string): string {
  let s = uid.toLowerCase();
  s = s.replace(/^model_/, "");                       // legacy MODEL_GPT_5_2_LOW
  s = s.replace(/_/g, "-");                           // legacy underscores — before suffix strip
  s = s.replace(/:.*$/, "");                          // :high / :low-priority
  s = s.replace(/-(low|medium|high|xhigh|max|minimal|none|thinking|reasoning)(?=-|$)/g, "");
  s = s.replace(/-(fast|priority|1m)$/g, "");
  return s;
}

// ----------------------------------------------------------------------------
// Speed class — heuristic, since no public API reports real throughput.
// "Fast" variants are explicit; small/flash/mini families are quick;
// huge-context and heavyweight reasoning models are slow.
// ----------------------------------------------------------------------------

const FAST_SUFFIXES = ["-fast", "lightning", "flash", "mini", "haiku", "swe"];
const SLOW_MARKERS = ["opus", "astra", "sol", "luna", "fable", "1m", "codex"];

export function speedClass(uid: string): "fast" | "medium" | "slow" {
  const s = baseUid(uid);
  if (FAST_SUFFIXES.some(m => s.includes(m))) return "fast";
  if (SLOW_MARKERS.some(m => s.includes(m))) return "slow";
  return "medium";
}

// ----------------------------------------------------------------------------
// Provider speed stats (tps) — collected once from OpenRouter model pages.
//
// The public endpoints API returns throughput_last_30m: null, but each model
// page (openrouter.ai/<orId>) renders a per-provider table with real P50
// latency and throughput. `cli.ts speeds` scrapes those pages and saves
// speeds.json (committed to the repo as a snapshot); at runtime we only read
// the file — no scraping while serving.
// ----------------------------------------------------------------------------

export interface SpeedInfo {
  /** Median output tokens/sec across providers — the "crowd average". */
  tpsMedian?: number;
  /** Best (max) tps across providers — what the fastest endpoint serves. */
  tpsBest?: number;
  /** Best (min) round-trip latency in seconds. */
  latencyBestS?: number;
}

type SpeedsFile = Record<string, SpeedInfo | string | undefined>;

let speedsCache: Record<string, SpeedInfo> | null = null;

export function loadSpeeds(): Record<string, SpeedInfo> {
  if (speedsCache) return speedsCache;
  speedsCache = {};
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(process.cwd(), "speeds.json"), "utf8")) as SpeedsFile;
    for (const [k, v] of Object.entries(raw)) {
      if (k.startsWith("_") || !v || typeof v !== "object") continue;
      speedsCache[k] = v;
    }
  } catch { /* no speeds.json — fine */ }
  return speedsCache;
}

export function clearSpeedsCache(): void {
  speedsCache = null;
}

/** Speed stats for a Windsurf uid via the OR mapping. Null when unknown. */
export function speedInfo(uid: string): SpeedInfo | null {
  // SWE models aren't on OpenRouter — hand-set a realistic 100 tps
  // (they're Cognition's own fast agentic line, feels right in practice).
  if (baseUid(uid).startsWith("swe-")) return { tpsMedian: 100 };
  const orId = WINDSURF_TO_OR[baseUid(uid)];
  if (!orId) return null;
  return loadSpeeds()[orId] ?? null;
}

const TPS_RE = /(\d+(?:\.\d+)?)\s*tps\b/g;
const LATENCY_RE = /(\d+(?:\.\d+)?)s(?![a-z])/g;

function median(xs: number[]): number | undefined {
  if (!xs.length) return undefined;
  const s = [...xs].sort((a, b) => a - b);
  const mid = s.length >> 1;
  return s.length % 2 ? s[mid] : (s[mid - 1]! + s[mid]!) / 2;
}

/** Fetch one OR model page and extract per-provider tps/latency stats.
 *  Scripts/styles/tags are stripped first so only visible table text remains. */
export async function fetchSpeedInfo(orId: string): Promise<SpeedInfo> {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(new Error("speed fetch timeout")), RANKS_FETCH_TIMEOUT_MS);
  let html: string;
  try {
    const resp = await fetch(`https://openrouter.ai/${orId}`, {
      signal: ac.signal,
      headers: { "User-Agent": "windsurf-openai-proxy (github.com/ploginoff/windsurf-openai-proxy)" },
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    html = await resp.text();
  } finally {
    clearTimeout(timer);
  }
  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ");

  const tps: number[] = [];
  for (const m of text.matchAll(TPS_RE)) {
    const v = Number(m[1]);
    if (Number.isFinite(v) && v > 0 && v < 1000) tps.push(v);
  }
  const lat: number[] = [];
  for (const m of text.matchAll(LATENCY_RE)) {
    const v = Number(m[1]);
    if (Number.isFinite(v) && v > 0 && v < 60) lat.push(v);
  }
  const med = median(tps);
  return {
    ...(med !== undefined ? { tpsMedian: Math.round(med) } : {}),
    ...(tps.length ? { tpsBest: Math.max(...tps) } : {}),
    ...(lat.length ? { latencyBestS: Math.round(Math.min(...lat) * 10) / 10 } : {}),
  };
}

/** Collect speed stats for every mapped OR model and write speeds.json.
 *  Existing entries survive individual page failures. Returns models fetched. */
export async function collectSpeeds(
  onProgress?: (done: number, total: number, orId: string) => void,
): Promise<number> {
  const orIds = [...new Set(Object.values(WINDSURF_TO_OR))].sort();
  const prev = loadSpeeds();
  const out: SpeedsFile = { _fetchedAt: new Date().toISOString() };
  let ok = 0;
  for (let i = 0; i < orIds.length; i++) {
    const orId = orIds[i]!;
    onProgress?.(i + 1, orIds.length, orId);
    try {
      const fetched = await fetchSpeedInfo(orId);
      out[orId] = { ...prev[orId], ...fetched };
      ok++;
    } catch {
      if (prev[orId]) out[orId] = prev[orId]; // keep last known good
    }
    await new Promise(r => setTimeout(r, 250)); // be polite to openrouter
  }
  fs.writeFileSync(path.join(process.cwd(), "speeds.json"), JSON.stringify(out, null, 2) + "\n");
  clearSpeedsCache();
  return ok;
}

// ----------------------------------------------------------------------------
// Manual fallback ranks (SWE models are Cognition-internal, not on OpenRouter)
// ----------------------------------------------------------------------------

/** Power scores for models with no OR counterpart, calibrated to the same
 *  0-99 scale as the AA index via Cognition's FrontierCode 2.0 leaderboard
 *  (cognition.com/frontiercode) — the one benchmark where SWE, Claude, GPT,
 *  Gemini and GLM are ranked on a single scale, and AA Intelligence Index
 *  v5.0.2 itself includes FrontierCode-AA 2.0. Linear fit over 14 anchor
 *  models present on both the board and OR (RMS 2.5):
 *      AA ≈ 9.5 + 1.11 × FC%
 *  Historical note: the first manual scores were taken from FrontierCode 1.1
 *  percentages (SWE-2 = 50.0% → ★50), which inflated them ~1.4× — FC 2.0 is a
 *  harder, rescored suite (SWE-2 = 24.1% there). Lightning variants share the
 *  base model's score: Ultrafast is the same model on Cerebras at 10× speed. */
const MANUAL_SCORES: Record<string, number> = {
  "swe-2-1": 50,               // below the GPT-6.2 frontier (Sol ★57, Astra ★62);
                              // FC 41.3% ≈ Sonnet 5.5, but capped under GPT frontier
  "swe-2-1-lightning": 50,     // same model, Cerebras 10×
  "swe-2": 36,                 // FC 24.1% — between Muse Wonder (25.3/★44) and GPT-6 Luna (22.7/★28)
  "swe-2-lightning": 36,
  "swe-2-flash": 36,           // FC 24.0% — statistically tied with SWE-2 high
  "swe-2-flash-lightning": 36,
  "swe-1-7": 27,               // FC 15.5% — right at GLM 5.3 Flash (14.9/★28)
  "swe-1-7-lightning": 27,
  "swe-1-6": 11,               // FC 1.3%
};

export function manualScore(uid: string): number | undefined {
  return MANUAL_SCORES[baseUid(uid)];
}

// ----------------------------------------------------------------------------
// Ж (fat coefficient) — real OpenRouter compute per $1 of subscription.
// Ж = (quota $/mo ÷ plan $/mo) × (blended OR price ÷ blended WS price)
//   ≈ ×14.5 ÷ markup on Pro ($50/wk quota, $15/mo plan).
// Ж ≥ 10 → burn freely; Ж < 1 → OpenRouter direct beats the subscription.
// ----------------------------------------------------------------------------

export interface FatKParams {
  /** Weekly quota limit in USD (from GetUserStatus f15). */
  quotaWeeklyUsd?: number;
  /** Plan price in USD/mo (Pro = 15). */
  planUsdPerMo?: number;
}

const DEFAULT_PLAN_USD_PER_MO = 15;
const WEEKS_PER_MO = 365.25 / 7 / 12;

/** Ж for a model: undefined when WS or OR price is unknown. */
export async function fatK(
  uid: string,
  wsIn: number | undefined,
  wsOut: number | undefined,
  params?: FatKParams,
): Promise<number | undefined> {
  const ws = blendedPricePer1M({ input: wsIn, output: wsOut });
  if (ws === undefined || ws <= 0) return undefined;
  const info = await lookupOrInfo(uid);
  const or = info ? blendedPricePer1M({ input: info.inputPer1M, output: info.outputPer1M }) : undefined;
  if (or === undefined || or <= 0) return undefined;
  const quotaWeekly = params?.quotaWeeklyUsd ?? 50;
  const plan = params?.planUsdPerMo ?? DEFAULT_PLAN_USD_PER_MO;
  const subBase = (quotaWeekly * WEEKS_PER_MO) / plan;
  return subBase * or / ws;
}

// ----------------------------------------------------------------------------
// ranks.json — optional user overrides next to the CLI
// ----------------------------------------------------------------------------
// Format: { "claude-opus-5-5-max": 58, "some-new-model": 42 }
// Wins over everything; lets you score brand-new models before they hit OR.

let userRanksCache: Record<string, number> | null = null;

function loadUserRanks(): Record<string, number> {
  if (userRanksCache) return userRanksCache;
  userRanksCache = {};
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(process.cwd(), "ranks.json"), "utf8")) as Record<string, unknown>;
    for (const [k, v] of Object.entries(raw)) {
      if (typeof v === "number" && Number.isFinite(v)) userRanksCache[k] = v;
    }
  } catch { /* no ranks.json — fine */ }
  return userRanksCache;
}

export function userRankOverride(uid: string): number | undefined {
  return loadUserRanks()[uid] ?? loadUserRanks()[baseUid(uid)];
}

/** Best-known power score for a Windsurf uid: ranks.json > OpenRouter > manual SWE table. */
export async function powerScore(uid: string): Promise<number | undefined> {
  return userRankOverride(uid)
    ?? (await lookupOrInfo(uid))?.score
    ?? manualScore(uid);
}
