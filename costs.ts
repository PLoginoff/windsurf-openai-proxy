/**
 * Cost tiers for the model list.
 *
 * Windsurf publishes no pricing, but its GetUserStatus RPC returns per-model
 * credits-per-prompt and promo windows — the single source of truth used here.
 * Users can override tiers via a tiers.json file next to the CLI.
 */

import * as fs from "fs";
import * as path from "path";

export type PriceTier = "free" | "promo" | "$" | "$$" | "$$$" | "unknown";

export interface UsageSummary {
  promptTokens?: number;
  completionTokens?: number;
  cachedInputTokens?: number;
  cacheCreationInputTokens?: number;
}

/**
 * Tier from Windsurf's own credits-per-prompt (GetUserStatus f3).
 * @deprecated Since March 2026 Windsurf moved to a token-based quota system —
 * credits-per-prompt is a legacy field. Prefer tierFromPricing() which uses
 * the real $/1M token prices (f32) that the quota actually meters.
 */
export function tierFromCredits(credits: number): PriceTier {
  if (credits <= 0) return "free";
  if (credits < 10) return "$";
  if (credits < 100) return "$$";
  return "$$$";
}

/** Rough blended $/1M across a typical coding session (30k in + 2k out).
 *  Output weight is higher because generation is what costs money. */
export function blendedPricePer1M(p: { input?: number; output?: number }): number | undefined {
  if (p.input === undefined && p.output === undefined) return undefined;
  const inp = p.input ?? 0;
  const out = p.output ?? inp * 4; // output usually ~3-5x input price
  // weight: ~94% input tokens, ~6% output tokens by volume in agentic flows,
  // but output drives ~40% of spend at 4-8x price — blend 60/40 by cost share.
  return inp * 0.6 + out * 0.4;
}

// ----------------------------------------------------------------------------
// Burn ratio — how fast the weekly quota burns at the reference workload.
// ----------------------------------------------------------------------------

/** Reference workload for burn_ratio, measured on the article-processing flow:
 *  100 requests/day at ~477k tokens per request (big-context input). */
export const BURN_REQUESTS_PER_DAY = 100;
export const BURN_TOKENS_PER_REQ = 477_000;

/**
 * burn_ratio — daily spend at the reference workload as a multiple of the
 * sustainable daily spend (weekly quota / 7):
 *   burn_ratio = (req/day × tokens/req × blended $/1M) ÷ (quota/wk ÷ 7)
 * < 1 → the quota lasts the week; ≥ 1 → it won't; 0 → free (quota-free promo).
 * Displayed in the model list rounded to an integer: "0x", "1x", "7x", "12x".
 */
export function burnRatio(p: {
  blendedPer1M?: number;
  quotaWeeklyUsd?: number;
  requestsPerDay?: number;
  tokensPerReq?: number;
}): number | undefined {
  if (p.blendedPer1M === undefined) return undefined;
  const requestsPerDay = p.requestsPerDay ?? BURN_REQUESTS_PER_DAY;
  const tokensPerReq = p.tokensPerReq ?? BURN_TOKENS_PER_REQ;
  const quotaWeeklyUsd = p.quotaWeeklyUsd ?? 50; // Pro default (GetUserStatus f15)
  const dailySpendUsd = requestsPerDay * (tokensPerReq / 1e6) * p.blendedPer1M;
  return dailySpendUsd / (quotaWeeklyUsd / 7);
}

/** Tier from real $/1M token prices (GetUserStatus f32) — what the quota
 *  system actually bills since March 2026. Thresholds tuned so GLM-5.3 Flash
 *  ($0.15/$0.5) lands at $, GLM-5.3 Max ($1.4/$4.4) at $$, Claude ($5/$25) at $$$. */
export function tierFromPricing(p: { input?: number; output?: number }): PriceTier {
  const blended = blendedPricePer1M(p);
  if (blended === undefined) return "unknown";
  // Buckets roughly matching the Windsurf plugin's color hints:
  //   $   ≲ $1/1M blended  (GLM-5.3 Flash, GPT-6 Luna, DeepSeek Flash)
  //   $$  ≲ $4/1M blended  (GLM-5.3 Max, GPT-5.x, Grok 4.5, Gemini Pro)
  //   $$$ >  $4/1M blended (Claude Opus/Sonnet, GPT-5.4 Fast, Grok 4.6)
  if (blended < 1.0) return "$";
  if (blended < 4.0) return "$$";
  return "$$$";
}

/** Tier badge appended to a model display name: " $$" / " free" / " promo" / " unknown". */
export function tierAnnotation(tier: PriceTier): string {
  return ` ${tier}`;
}

/**
 * Strip a trailing cost annotation from a model id/name sent back by a client.
 * Handles the burn-ratio badge (" 12x"), legacy tier/ж badges and the old
 * dollar/plan/included forms.
 */
export function stripCostAnnotation(s: string): string {
  return s
    // current format: "Name ★76 12x" — burn ratio after rank
    .replace(/\s+\d+x\s*$/, "")                              // burn ratio " 12x" / " 0x"
    // legacy formats
    .replace(/\s+\${1,3}\s*$/, "")                           // tier badge " $"
    .replace(/\s+(free|promo|unknown)\s*$/, "")
    .replace(/\s+ж[\d.∞]+\s*$/, "")                          // fat coefficient " ж29" / " ж∞"
    // legacy parenthesized format: "Name ($)" / "Name ★76 ($)"
    .replace(/\s*\(\${1,3}\)\s*$/, "")
    .replace(/\s*\((free|promo|unknown|plan|included)\)\s*$/, "")
    .replace(/\s*\(≈?\$[\d.]+\/\$[\d.]+\s+per\s+1M\)\s*$/, "")
    .replace(/\s*\u2605\d+\s*$/, "");                        // rank badge " ★76" (last)
}

// Human-readable name from a raw model_uid, e.g.
// "claude-opus-5-5-medium" → "Claude Opus 5.5 Medium". Used when a catalog
// entry has no label of its own.
const ACRONYMS = new Set(["gpt", "swe", "kimi", "glm"]);
const WORD_OVERRIDES: Record<string, string> = { deepseek: "DeepSeek" };

function titleizeWord(w: string): string {
  const lower = w.toLowerCase();
  if (WORD_OVERRIDES[lower]) return WORD_OVERRIDES[lower];
  if (ACRONYMS.has(lower)) return lower.toUpperCase();
  return w.charAt(0).toUpperCase() + w.slice(1);
}

const NUMERIC_RE = /^\d+(\.\d+)*$/;

export function titleizeModelId(id: string): string {
  return id
    .split(":")
    .map(part => {
      const words = part.split("-").map(titleizeWord);
      // Merge consecutive numeric tokens into a version: "5-5" → "5.5"
      const out: string[] = [];
      for (const w of words) {
        const prev = out[out.length - 1];
        if (prev !== undefined && /^\d+$/.test(w) && NUMERIC_RE.test(prev)) {
          out[out.length - 1] = `${prev}.${w}`;
        } else {
          out.push(w);
        }
      }
      return out.join(" ");
    })
    .join(" ");
}

// ----------------------------------------------------------------------------
// Effort-suffix abbreviations — Windsurf labels are long ("SWE-2.1 XHigh Fast",
// "GPT-5.4 Medium Thinking"), and with ★ rank + burn ratio they overflow the
// picker. Only TRAILING effort words are squeezed; family words (Flash,
// Lightning, Mini) stay intact so "Gemini 3.8 Flash" never becomes "… F".
// ----------------------------------------------------------------------------

const EFFORT_ABBREV: Record<string, string> = {
  low: "L",
  medium: "M",
  high: "H",
  xhigh: "xH",
  max: "Mx",
  minimal: "MI",
  none: "N",
  fast: "F",
  ultrafast: "UF",
};

/** "SWE-2.1 XHigh Fast" → "SWE-2.1 XHF"; "GLM-5.3 Flash Max" → "GLM-5.3 Flash MX";
 *  "GLM-5.2 High 1M" → "GLM-5.2 H·1M"; "SWE-2 High" → "SWE-2 H". Multi-token
 *  effort tails join without spaces ("XHigh Fast" → "XHF"); 1M is a context
 *  variant, not an effort — joined with a separator dot for readability. */
export function abbreviateEffort(label: string): string {
  const words = label.trim().split(/\s+/);
  const tail: string[] = [];
  let i = words.length;
  let hasCtx = false; // trailing 1M — context variant, not an effort level
  while (i > 0) {
    if (words[i - 2]?.toLowerCase() === "no" && words[i - 1]?.toLowerCase() === "thinking") {
      // "No Thinking" marks a non-reasoning variant — keep it (drops to NT),
      // while plain "Thinking" carries no info and is dropped entirely.
      tail.push("NT");
      i -= 2;
      continue;
    }
    if (words[i - 1].toLowerCase() === "thinking") {
      i -= 1; // drop "Thinking" — effort context already says it
      continue;
    }
    const w = words[i - 1].toLowerCase();
    if (w === "1m") {
      hasCtx = true; // keep position (always after efforts) — just flag it
      i -= 1;
      continue;
    }
    const ab = EFFORT_ABBREV[w];
    if (ab === undefined) break;
    tail.push(ab);
    i -= 1;
  }
  if (tail.length === 0) return label;
  const suffix = tail.reverse().join("") + (hasCtx ? "\u00b71M" : "");
  return [...words.slice(0, i), suffix].join(" ");
}

// ----------------------------------------------------------------------------
// Devin Local-only models (hidden from the model list)
// ----------------------------------------------------------------------------
// GetUserStatus returns ALL models, but the chat endpoint rejects some with
// "This model is only in Devin Local" (verified by live-probing every uid on
// 2026-10-13 and re-verified 1 request per uid on 2026-10-21: all 80 of
// gpt-5-6-* and gpt-6-{astra,sol,luna,terra}-* answered devin-local).
// There is no flag in the status payload, so we hide them by pattern.
// A tiers.json entry (any tier value) for a matching uid re-enables it.

const DEVIN_LOCAL_UID_PREFIXES = ["gpt-5-6-", "gpt-6-"];
// model_gpt_oss_120b is NOT hidden here: it answers "Feature not available in
// your country" (geo-gate, not a broken model) — leave it visible and let the
// caller see the upstream error.

// ----------------------------------------------------------------------------
// User overrides — tiers.json in the working directory
// ----------------------------------------------------------------------------
// Brand-new models may lack credits data; this lets you assign tiers yourself.
// Format (exact id or prefix with `*`):
//   {
//     "claude-fable-5-1-medium": "$$",
//     "gpt-5-3-codex-*": "$$",
//     "gpt-6-experimental": "unknown"
//   }
// Values: "free" | "promo" | "$" | "$$" | "$$$" | "unknown" | "blocked".
// Special value "blocked" hides a model from the list entirely; conversely,
// any tier value for a Devin Local-pattern uid re-enables it.
// Overrides win over live Windsurf data; restart the proxy to pick up edits.

export type UserTierValue = "free" | "promo" | "$" | "$$" | "$$$" | "unknown" | "blocked";

let userTiersCache: Array<[key: string, tier: UserTierValue]> | null = null;

function loadUserTiers(): Array<[string, UserTierValue]> {
  if (userTiersCache) return userTiersCache;
  userTiersCache = [];
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(process.cwd(), "tiers.json"), "utf8")) as Record<string, unknown>;
    for (const [key, value] of Object.entries(raw)) {
      if (value === "free" || value === "promo" || value === "$" || value === "$$" || value === "$$$" || value === "unknown" || value === "blocked") {
        userTiersCache.push([key, value]);
      }
    }
  } catch { /* no tiers.json or malformed — fine */ }
  return userTiersCache;
}

/** tiers.json lookup: exact id → exact base → longest `*` prefix. Undefined = no override. */
export function userTierOverride(id: string): UserTierValue | undefined {
  const base = id.split(":")[0];
  const overrides = loadUserTiers();
  for (const scope of [id, base]) {
    for (const [key, value] of overrides) {
      if (key === scope) return value;
    }
  }
  const prefixes = overrides.filter(([k]) => k.endsWith("*")).sort((a, b) => b[0].length - a[0].length);
  for (const [key, value] of prefixes) {
    if (base.startsWith(key.slice(0, -1))) return value;
  }
  return undefined;
}

// ----------------------------------------------------------------------------
// User burn overrides — burns.json in the working directory
// ----------------------------------------------------------------------------
// The computed Nx badge can lie for models whose real-world flow doesn't match
// the reference workload (e.g. SWE Ultrafast bills per-token at Cerebras rates
// but agentic sessions there are short). Format mirrors tiers.json — exact uid
// or prefix with `*`, value = integer burn ratio:
//   { "swe-2-1-ultrafast*": 10 }
// Overrides win over computed values; restart the proxy to pick up edits.

let userBurnsCache: Array<[key: string, burn: number]> | null = null;

function loadUserBurns(): Array<[string, number]> {
  if (userBurnsCache) return userBurnsCache;
  userBurnsCache = [];
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(process.cwd(), "burns.json"), "utf8")) as Record<string, unknown>;
    for (const [key, value] of Object.entries(raw)) {
      if (typeof value === "number" && Number.isFinite(value)) {
        userBurnsCache.push([key, value]);
      }
    }
  } catch { /* no burns.json or malformed — fine */ }
  return userBurnsCache;
}

/** Glob → regex: `*` matches any run of chars. */
function globToRegex(glob: string): RegExp {
  const escaped = glob.replace(/[.*+?^${}()|[\]\\]/g, m => m === "*" ? "\x01" : `\\${m}`);
  return new RegExp(`^${escaped.replace(/\x01/g, ".*")}$`);
}

/** burns.json lookup: exact id/base first, then glob patterns (`*` anywhere).
 *  Longest pattern wins. Undefined = no override. */
export function userBurnOverride(id: string): number | undefined {
  const base = id.split(":")[0];
  const overrides = loadUserBurns();
  for (const scope of [id, base]) {
    for (const [key, value] of overrides) {
      if (key === scope) return value;
    }
  }
  const globs = overrides.filter(([k]) => k.includes("*")).sort((a, b) => b[0].length - a[0].length);
  for (const [key, value] of globs) {
    if (globToRegex(key).test(base)) return value;
  }
  return undefined;
}

/** True if the model should be hidden from the list (Devin Local-only,
 *  or "blocked" in tiers.json). An explicit tiers.json tier re-enables it. */
export function isBlockedModel(uid: string): boolean {
  const override = userTierOverride(uid);
  if (override === "blocked") return true;
  if (override !== undefined) return false;
  const base = uid.split(":")[0].toLowerCase();
  return DEVIN_LOCAL_UID_PREFIXES.some(p => base.startsWith(p));
}
