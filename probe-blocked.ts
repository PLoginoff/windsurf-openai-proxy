/**
 * probe-blocked.ts — live-probe every hidden (Devin-Local-pattern) model uid.
 *
 * One "Say OK" chat request per uid, straight through streamChatEvents (no
 * proxy, no retry wrapper). Classifies the attempt:
 *   devin-local  — "This model is only in Devin Local" (our hiding is correct)
 *   ok           — model answered (our hiding is WRONG — model is alive)
 *   other        — any other error (worth eyeballing)
 * Prints a per-uid line and a grand total. Results saved to /tmp/ws-probe-result.json.
 *
 * Usage: bun probe-blocked.ts
 */
import * as fs from "fs";
import { streamChatEvents } from "./chat";

interface Entry { uid: string; label?: string }

const blocked: Entry[] = JSON.parse(fs.readFileSync("/tmp/ws-blocked.json", "utf8"));

type Outcome = "ok" | "devin-local" | "other";

async function probeOnce(uid: string): Promise<{ outcome: Outcome; detail: string }> {
  try {
    const cred = JSON.parse(fs.readFileSync(process.env.HOME + "/.config/opencode-windsurf-auth/credentials.json", "utf8"));
    let text = "";
    let sawTool = false;
    for await (const ev of streamChatEvents({
      apiKey: cred.apiKey,
      apiServerUrl: cred.apiServerUrl,
      modelUid: uid,
      messages: [{ role: "user", content: "Say OK" }],
    })) {
      if (ev.kind === "text") text += ev.text;
      if (ev.kind === "tool_call_start") sawTool = true;
    }
    if (text.startsWith("Error:")) {
      if (/only in Devin Local/i.test(text)) return { outcome: "devin-local", detail: text.slice(0, 90) };
      return { outcome: "other", detail: text.slice(0, 90) };
    }
    if (text.length > 0 || sawTool) return { outcome: "ok", detail: text.slice(0, 60) };
    return { outcome: "other", detail: "empty response" };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    if (/only in Devin Local/i.test(msg)) return { outcome: "devin-local", detail: msg.slice(0, 90) };
    return { outcome: "other", detail: msg.slice(0, 90) };
  }
}

const results: Record<string, { outcome: Outcome; detail: string }> = {};
let done = 0;

for (const { uid } of blocked) {
  const { outcome, detail } = await probeOnce(uid);
  results[uid] = { outcome, detail };
  done++;
  console.log(`[${done}/${blocked.length}] ${uid}: ${outcome}${detail ? ` | ${detail}` : ""}`);
}

fs.writeFileSync("/tmp/ws-probe-result.json", JSON.stringify(results, null, 1));

const alive = Object.entries(results).filter(([, r]) => r.outcome === "ok");
const dead = Object.entries(results).filter(([, r]) => r.outcome === "devin-local");
const other = Object.entries(results).filter(([, r]) => r.outcome === "other");

console.log("\n=== SUMMARY ===");
console.log(`probed: ${Object.keys(results).length} uids, 1 request each`);
console.log(`ALIVE: ${alive.length}${alive.length ? " → " + alive.map(([u]) => u).join(", ") : ""}`);
console.log(`devin-local (hiding correct): ${dead.length}`);
console.log(`other errors: ${other.length}${other.length ? " → " + other.map(([u, r]) => `${u} (${r.detail.slice(0, 40)})`).join("; ") : ""}`);
