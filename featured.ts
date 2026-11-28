/**
 * Featured models — pinned to the top of the model list.
 *
 * Selected algorithmically by `pickFeaturedUids()`: all free models (one best
 * variant per family) + top 10 families by fat coefficient (ж) and rank (★).
 * Optional manual overrides can still be listed in `FEATURED_UIDS`.
 */
import { baseUid } from "./ranks";

export const FEATURED_UIDS: string[] = [];

export const TOP_FEATURED_COUNT = 10;

export interface FeaturedCandidate {
  uid: string;
  free: boolean;
  /** Integer 2-digit rank (0-99). */
  rank?: number;
  /** Integer 2-digit fat coefficient (0-99). */
  zhir?: number;
}

/** Effort preference when picking a single representative per model family. */
function effortPriority(uid: string): number {
  const s = uid.toLowerCase();
  if (s.endsWith("-fast")) return 99;
  const trimmed = s.replace(/-lightning$/, "");
  if (trimmed.endsWith("-high")) return 1;
  if (trimmed.endsWith("-medium")) return 2;
  if (trimmed.endsWith("-max")) return 3;
  if (trimmed.endsWith("-xhigh")) return 4;
  if (trimmed.endsWith("-low")) return 5;
  if (trimmed.endsWith("-minimal") || trimmed.endsWith("-none")) return 6;
  return 3;
}

function familyKey(uid: string): string {
  const b = baseUid(uid);
  // Collapse legacy alias `claude-5-fable` into `claude-fable-5-1`.
  if (b === "claude-5-fable") return "claude-fable-5-1";
  return b;
}

function isBetterVariant(a: FeaturedCandidate, b: FeaturedCandidate): boolean {
  const za = a.zhir ?? -1, zb = b.zhir ?? -1;
  if (za !== zb) return za > zb;
  const ra = a.rank ?? -1, rb = b.rank ?? -1;
  if (ra !== rb) return ra > rb;
  const ea = effortPriority(a.uid), eb = effortPriority(b.uid);
  if (ea !== eb) return ea < eb;
  return a.uid.localeCompare(b.uid) > 0;
}

/**
 * Compute ordered list of featured model_uids:
 *   1. Explicit `FEATURED_UIDS` overrides (if any)
 *   2. Free models (best variant per family, ordered by rank desc)
 *   3. Top `topN` non-free families by integer fat coefficient (ж desc), then rank (★ desc)
 */
export function pickFeaturedUids(
  candidates: FeaturedCandidate[],
  topN = TOP_FEATURED_COUNT,
): string[] {
  const byFamily = new Map<string, FeaturedCandidate>();
  for (const c of candidates) {
    const key = familyKey(c.uid);
    const prev = byFamily.get(key);
    if (!prev || (c.free && !prev.free) || (c.free === prev.free && isBetterVariant(c, prev))) {
      byFamily.set(key, c);
    }
  }

  const reps = [...byFamily.values()];
  const freePicks = reps
    .filter(c => c.free)
    .sort((a, b) => (b.rank ?? -1) - (a.rank ?? -1) || a.uid.localeCompare(b.uid));

  const topPicks = reps
    .filter(c => !c.free && c.zhir !== undefined && c.rank !== undefined)
    .sort((a, b) =>
      ((b.zhir ?? -1) - (a.zhir ?? -1)) ||
      ((b.rank ?? -1) - (a.rank ?? -1)) ||
      b.uid.localeCompare(a.uid),
    )
    .slice(0, topN);

  const out: string[] = [];
  const seen = new Set<string>();
  const add = (uid: string) => {
    if (!seen.has(uid)) {
      seen.add(uid);
      out.push(uid);
    }
  };
  for (const uid of FEATURED_UIDS) add(uid);
  for (const c of freePicks) add(c.uid);
  for (const c of topPicks) add(c.uid);
  return out;
}

/**
 * Traffic-light markers for `recommend --all --md` (RECOMMENDATIONS tables).
 * Independent of FEATURED_UIDS (that list only pins models in the Zed picker).
 *
 * GREEN_FAMILIES — grab-it families, matched by base uid prefix (covers every
 * effort/variant suffix).
 * YELLOW_FAMILIES — powerful at a fair price, occasionally worth it; same
 * prefix matching. Anything >$4/1M blended stays 🔴 regardless.
 */
export const GREEN_FAMILIES: string[] = [
  "glm-5-3",      // 1cr workhorse line — best value on the platform
  "kimi-k3",      // strong open model, mid-price ($3/15 per 1M)
];

export const YELLOW_FAMILIES: string[] = [
  "claude-fable-5",       // ★82 top intelligence, 40-80cr — for the hardest stuff
  "claude-opus-5",        // ★78, 75-160cr
  "gpt-5-5",              // ★75 frontier
  "grok-4-6",             // ★77, 10-30cr
  "claude-sonnet-5",      // ★72 solid mid
  "gpt-5-4",              // ★71 aging but capable
  "gemini-4-argon",       // ★? new, but pricey even at promo ($1/5 per 1M)
];
