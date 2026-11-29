# Windsurf model recommendations

> Practical advice for a Windsurf Pro subscription (November 2026), followed by the full model table.
> Regenerate the table with `npx tsx cli.ts recommend --all --md`; refresh TPS with `npx tsx cli.ts speeds`.
>
> **⚠ March 2026 change:** Windsurf replaced per-prompt **credits** with a **token-priced quota** (a single 7-day window; the "daily quota exhausted" error text refers to the same window). The `creditsPerPrompt` field in GetUserStatus is legacy — what actually burns your quota is the `$/1M tokens` price (f32 pricing below). A "1 credit" model isn't one prompt anymore — it's however many tokens the request uses. Pro gets roughly **$50**/week of API tokens (your account: **$93**/week).

## 🔥 Quota Burn Rate @ 100 requests/day (articles ~477k tokens/req)

> **burn_ratio** = (дневной расход) / (нед. квота / 7). **< 0.5 🟢** = запас есть, **0.5–1 🟡** = вписываешься, **1–2 🟠** = кончится до воскресенья, **> 2 🔴** = **ГОРИТ БЫСТРО**.

| # | Model | ★ | ж | $/1M | $/100req | burn_ratio |
|---|-------|---|---|------|----------|------------|
| 1 | SWE-2.1 High | 52 | ∞ | $0.00 | $0.00 | 0.0x 🟢 |
| 2 | SWE-2 High Ultrafast | 47 | ∞ | $0.00 | $0.00 | 0.0x 🟢 |
| 3 | SWE-2 Flash High | 45 | ∞ | $0.00 | $0.00 | 0.0x 🟢 |
| 4 | Nemotron 3.5 Lightning | 6 | 14 | $0.11 | $5.25 | 0.4x 🟢 |
| 5 | Nemotron 3.5 Super | 14 | 21 | $0.32 | $15.25 | 1.2x 🟠 |
| 6 | Nemotron 3 Ultra | 12 | 13 | $1.32 | $63.00 | 4.7x 🔴 |
| 7 | DeepSeek V4 Flash | — | 10 | $0.20 | $9.54 | 0.7x 🟡 |
| 8 | DeepSeek V4.1 Flash | 32 | 12 | $0.40 | $19.08 | 1.4x 🟠 |
| 9 | DeepSeek V4 Pro | 23 | 13 | $2.38 | $113.50 | 8.5x 🔴 |
| 10 | GLM-5.3 Flash | 28 | 14 | $0.29 | $13.83 | 1.0x 🟡 |
| 11 | GLM-5.3 Max | 32 | 3 | $2.60 | $124.00 | 9.3x 🔴 |
| 12 | Claude Haiku 5.5 | 37 | 14 | $0.26 | $12.40 | 0.9x 🟡 |
| 13 | Claude Sonnet 5.5 | 55 | 14 | $5.20 | $248.00 | 19x 🔴 |
| 14 | Claude Opus 5.5 | 59 | 14 | $10.40 | $496.00 | 38x 🔴 |
| 15 | GPT-6 Luna | 28 | 14 | $0.26 | $12.40 | 0.9x 🟡 |
| 16 | GPT-6 Terra | 51 | 14 | $2.60 | $124.00 | 9.3x 🔴 |
| 17 | GPT-6 Sol | 55 | 14 | $5.20 | $248.00 | 19x 🔴 |
| 18 | GPT-6 Astra | 57 | 14 | $26.00 | $1240.00 | 93x 🔴 |
| 19 | Kimi K3.1 Pro | 47 | 10 | $5.20 | $248.00 | 19x 🔴 |
| 20 | Kimi K3 | 17 | 12 | $7.80 | $372.00 | 28x 🔴 |
| 21 | Grok 4.7 | 35 | 14 | $3.60 | $172.00 | 13x 🔴 |
| 22 | Gemini 3.8 Flash | 31 | 16 | $1.95 | $93.00 | 7.0x 🔴 |
| 23 | Gemini 4 Argon | 51 | 14 | $5.20 | $248.00 | 19x 🔴 |
| 24 | Gemini 4 Hydrogen | 54 | 14 | $3.90 | $186.00 | 14x 🔴 |
| 25 | Gemini 4 Carbon | 60 | 14 | $5.20 | $248.00 | 19x 🔴 |
| 26 | Gemini 4 Neon | 62 | 14 | $7.80 | $372.00 | 28x 🔴 |

**TL;DR for 100 articles/day:** SWE-2x (free ∞), Nemotron Lightning / DeepSeek Flash / Nemotron Super / GLM-5.3 Flash / Haiku 5.5 / GPT-6 Luna (borderline 1 wk). Everything else 🔴 burns in hours.

---

## What to actually use

**TL;DR:** SWE-2 for free work, GLM-5.3 Flash / GPT-6 Luna for cheap routine, GLM-5.3 Max when you need frontier-level intelligence at ~$2.6/1M, and only buy Claude/GPT in Extra-Usage — at market price.

1. **Free Workhorse (`SWE-2 High ★50 free`):**
   - Costs **0 quota** while the promo window lasts (free models don't count against quota at all).
   - Best for routine edits, refactoring, exploring directories, running tools, and small bugs. Don't burn your weekly allowance on simple tasks.
2. **Cheap-but-smart (`GLM-5.3 Flash Max $`, `GPT-6 Luna $`, `Claude Haiku 5.5 $`):**
   - **DeepSeek V4 Flash** ~**$0.20/1M** blended — the cheapest model on the platform.
   - **Claude Haiku 5.5** ~**$0.26/1M** — nearly free, and it's a Claude (150tps).
   - **GPT-6 Luna** ~**$0.26/1M** — a solid second pick at the same price.
   - **GLM-5.3 Flash** ~**$0.29/1M** — the best quota-per-intelligence ratio in the GLM family. Fast and capable enough for most Zoo/Cline work.
   - **Kimi K2.7** ~**$2.2/1M** blended — mid-price, strong reasoning.
3. **Frontier intelligence (`GLM-5.3 Max ★75 $$` & friends):**
   - **GLM-5.3 Max** ~**$2.6/1M** blended — top-tier ★75 intelligence but noticeably pricier than Flash. Good for genuinely hard problems, overkill for routine tool loops.
   - **Claude Opus/Sonnet**, **GPT-5.4** — $5-15/1M blended. Worth it only for architectural work; save your weekly quota.
4. **Extra Usage Beyond the Weekly Quota (paying in real $):**
   - **Safe to buy in Windsurf:** Western frontier models (**Claude Opus/Sonnet 5.5**, **GPT-5.4**, **Gemini 3.8 Flash**) have zero markup in Extra-Usage — prices match OpenRouter and official APIs 1:1 (e.g. Claude Opus 5.5 is $4/$20 per 1M tokens either way).
   - **Do NOT buy via Windsurf Extra-Usage:** Chinese open models like **GLM-5.3**, **GLM-5.2**, or **Kimi K3**. Windsurf charges an **~18x markup on input tokens** ($1.40/1M vs $0.08/1M on OpenRouter). If your weekly quota runs out, switch to OpenRouter directly for these models!
   - **Exception:** **GLM-5.3 Flash** — its Windsurf price ($0.15/$0.5) carries a ~2.5-3x markup over OpenRouter ($0.05/$0.2), but it's absolutely cheap. A fast fallback when you're out of quota.
   - **Exception:** **Gemini 3.7/3.8 Flash** — WS $0.75/$3.75: exactly OpenRouter's price on 3.7, and *below* OR on 3.8 ($0.83/$4.13), at ★76 intelligence. The best value model to buy in Extra-Usage when the promo window is over.

## How to stretch the weekly quota

Windsurf meters **tokens**, not prompts — so the lever is context size, not request count:

- **Watch your context.** A 1M-token conversation burns quota ~30× faster than a 30k one. In agentic tools (Zed, Zoo/Cline), each tool round-trip re-sends the full system prompt + history — reset the chat when it gets long instead of letting it pile up.
- **Stick to one model.** Cache reads are ~5× cheaper than fresh input ($0.26 vs $1.4 on GLM-5.3 Max). Bouncing between models throws away the cache and re-bills the whole context.
- **Retries hurt twice.** A failed tool call that retries the full prompt is two quota hits — fix the root cause (e.g. a broken MCP config) instead of letting the agent loop.
- **Short prompts.** `@`-mention only the files the model actually needs; a 20k input is ~4× cheaper than 80k on the same model.

Run `npx tsx cli.ts recommend` anytime to get the live picture for your account.

## Current favorites (November 2026)

> **The deal:** Pro (~$15/mo) grants ~$50/week of quota ≈ **$217/mo of internal currency** — ×14.5 on your money, *if you burn it all*. WS also marks up per-model prices vs OpenRouter, so **ж** folds both into one number: **real OpenRouter compute per $1 of subscription at full quota burn** = ×14.5 ÷ markup (rounded to an integer).

Auto-selected by `pickFeaturedUids` (`free` families + top 10 by **ж** and **★**):

| Model | Rank¹ | WS $/1M in/out | OR $/1M in/out | ж² | Why it's here |
| --- | --- | --- | --- | --- | --- |
| **SWE-2.1 High** | ★52 | — | — | **∞** | Free promo. New routine workhorse — burns zero quota |
| **SWE-2 High Ultrafast** | ★47 | — | — | **∞** | Free promo. Fast 100 t/s agent loops — zero quota |
| **SWE-2 Flash High** | ★45 | — | — | **∞** | Free promo. Lightweight zero-quota edits |
| **Gemini 3.8 Flash High** | ★31 | 0.75/3.75 | 0.83/4.13 | **ж16** | Promo → Jan 2027. Priced *below* OpenRouter |
| **Gemini 3.7 Flash High** | ★31 | 0.75/3.75 | 0.83/4.13 | **ж16** | Promo → Jan 2027. Same discounted tier |
| **Claude Fable 5.2 High** | ★65 | 8/40 | 8/40 | **ж14** | Top intelligence on the platform at 1:1 market price |
| **Gemini 4 Neon High** | ★62 | 3/15 | 3/15 | **ж14** | Google's new Ultra-tier frontier at market price |
| **Gemini 4 Carbon High** | ★60 | 2/10 | 2/10 | **ж14** | Heavyweight Gemini 4 at Sonnet pricing |
| **Claude Opus 5.5 High** | ★59 | 4/20 | 4/20 | **ж14** | Anthropic flagship at 1:1 market price |
| **Claude Sonnet 5.5 High** | ★55 | 2/10 | 2/10 | **ж14** | Mainline daily driver at market price (94 t/s) |
| **Gemini 4 Hydrogen High** | ★54 | 1.5/7.5 | 1.5/7.5 | **ж14** | Fast Gemini 4 workhorse at market price |
| **Gemini 4 Argon High** | ★51 | 2/10 | 2/10 | **ж14** | Promo window, 1M output limit, low hallucination |
| **Claude Fable 5.1 High** | ★50 | 10/50 | 10/50 | **ж14** | Heavy reasoning at 1:1 market price |
| **Claude Haiku 5.5 High** | ★37 | 0.10/0.50 | 0.10/0.50 | **ж14** | Cheap & fast (150 t/s) Claude at market price |
| ⚠️ **GLM-5.3 Max** | ★32 | 1.40/4.40 (cache 0.26) | 0.07/1.40 | **ж3** | High WS input markup vs OpenRouter — only use with warm prompt cache |

¹ ★ = integer Artificial Analysis index via OpenRouter (0-99). ² **ж** (fat coefficient) = integer real OpenRouter compute per $1 of subscription at full quota burn = (quota ≈$217/mo ÷ $15/mo) × (OR price ÷ WS price) ≈ ×14.5 ÷ markup.

**Decision rule by ж:** **ж ≥ 10** → fat — burn freely, every subscription dollar buys ≥$10 of real OpenRouter compute. **1 ≤ ж < 10** → still beats paying OpenRouter directly, but each quota dollar buys only ж÷14.5 of what it would on an honest-price model — burn surplus quota only. **ж < 1** → the subscription LOSES to paying OpenRouter directly (GLM-5.3 Max fresh input: ж0.8) — never burn scarce quota there. Live per-model ж: `npx tsx cli.ts recommend` (needs OpenRouter reachable).

**Rule of thumb:** burn the quota on Claude/GPT/Gemini/Grok (×1.0 — full subsidy). Chinese open-weights via WS only as Flash-class fallbacks; once the quota is out, switch them to OpenRouter directly — WS Extra-Usage on GLM Max means paying the ×18 markup in real money.

> Snapshot for plan **Pro**, 209 models, generated 2026-11-28.

> Regenerate: `npx tsx cli.ts recommend --all --md`.

> **March 2026:** Windsurf replaced per-prompt credits with a token-priced quota — cost below is the real driver.

## All models

| Tier | Score | Cost/1M | WS $/1M in/out | OR $/1M in/out | Ж | Age | TPS | Model |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 🟢 FREE | 52 | 0 | - | - | ∞ | new | 100 | SWE-2.1 |
| 🟢 FREE | 52 | 0 | - | - | ∞ | new | 100 | SWE-2.1 Low |
| 🟢 FREE | 52 | 0 | - | - | ∞ | new | 100 | SWE-2.1 Medium |
| 🟢 FREE | 52 | 0 | - | - | ∞ | new | 100 | SWE-2.1 High |
| 🟢 FREE | 52 | 0 | - | - | ∞ | new | 100 | SWE-2.1 XHigh |
| 🟢 FREE | 52 | 0 | - | - | ∞ | new | 100 | SWE-2.1 Max |
| 🟢 FREE | 47 | 0 | 1/5 | - | ∞ | fresh | 100 | SWE-2 Medium Ultrafast |
| 🟢 FREE | 47 | 0 | 1/5 | - | ∞ | fresh | 100 | SWE-2 High Ultrafast |
| 🟢 FREE | 47 | 0 | 1/5 | - | ∞ | fresh | 100 | SWE-2 Max Ultrafast |
| 🟢 FREE | 45 | 0 | - | - | ∞ | fresh | 100 | SWE-2 Flash Medium |
| 🟢 FREE | 45 | 0 | - | - | ∞ | fresh | 100 | SWE-2 Flash High |
| 🟢 FREE | 45 | 0 | - | - | ∞ | fresh | 100 | SWE-2 Flash Max |
| 🔴 | 51 | 5.2 | 2/10 | 2/10 | ж14 | fresh | - | Gemini 4 Argon Low |
| 🔴 | 51 | 5.2 | 2/10 | 2/10 | ж14 | fresh | - | Gemini 4 Argon Medium |
| 🔴 | 51 | 5.2 | 2/10 | 2/10 | ж14 | fresh | - | Gemini 4 Argon High |
| 🟢 PROMO | 31 | 1.95 | 0.75/3.75 | 0.83/4.13 | ж16 | fresh | 77 | Gemini 3.8 Flash Medium |
| 🟢 PROMO | 31 | 1.95 | 0.75/3.75 | 0.83/4.13 | ж16 | fresh | 77 | Gemini 3.7 Flash Low |
| 🟢 PROMO | 31 | 1.95 | 0.75/3.75 | 0.83/4.13 | ж16 | fresh | 77 | Gemini 3.7 Flash Medium |
| 🟢 PROMO | 31 | 1.95 | 0.75/3.75 | 0.83/4.13 | ж16 | fresh | 77 | Gemini 3.7 Flash High |
| 🟢 PROMO | 31 | 1.95 | 0.75/3.75 | 0.83/4.13 | ж16 | fresh | 77 | Gemini 3.8 Flash Low |
| 🟢 PROMO | 31 | 1.95 | 0.75/3.75 | 0.83/4.13 | ж16 | fresh | 77 | Gemini 3.8 Flash High |
| 🔴 | 65 | 20.8 | 8/40 | 8/40 | ж14 | new | - | Claude Fable 5.2 Medium |
| 🔴 | 65 | 20.8 | 8/40 | 8/40 | ж14 | new | - | Claude Fable 5.2 Low |
| 🔴 | 65 | 20.8 | 8/40 | 8/40 | ж14 | new | - | Claude Fable 5.2 High |
| 🔴 | 65 | 20.8 | 8/40 | 8/40 | ж14 | new | - | Claude Fable 5.2 XHigh |
| 🔴 | 65 | 20.8 | 8/40 | 8/40 | ж14 | new | - | Claude Fable 5.2 Max |
| 🔴 | 65 | 41.6 | 16/80 | 8/40 | ж7 | new | - | Claude Fable 5.2 Low Fast |
| 🔴 | 65 | 41.6 | 16/80 | 8/40 | ж7 | new | - | Claude Fable 5.2 Medium Fast |
| 🔴 | 65 | 41.6 | 16/80 | 8/40 | ж7 | new | - | Claude Fable 5.2 High Fast |
| 🔴 | 65 | 41.6 | 16/80 | 8/40 | ж7 | new | - | Claude Fable 5.2 XHigh Fast |
| 🔴 | 65 | 41.6 | 16/80 | 8/40 | ж7 | new | - | Claude Fable 5.2 Max Fast |
| 🔴 | 62 | 7.8 | 3/15 | 3/15 | ж14 | new | - | Gemini 4 Neon Low |
| 🔴 | 62 | 7.8 | 3/15 | 3/15 | ж14 | new | - | Gemini 4 Neon Medium |
| 🔴 | 62 | 7.8 | 3/15 | 3/15 | ж14 | new | - | Gemini 4 Neon High |
| 🔴 | 62 | 7.8 | 3/15 | 3/15 | ж14 | new | - | Gemini 4 Neon XHigh |
| 🔴 | 60 | 5.2 | 2/10 | 2/10 | ж14 | new | - | Gemini 4 Carbon Medium |
| 🔴 | 60 | 5.2 | 2/10 | 2/10 | ж14 | new | - | Gemini 4 Carbon Low |
| 🔴 | 60 | 5.2 | 2/10 | 2/10 | ж14 | new | - | Gemini 4 Carbon High |
| 🔴 | 59 | 10.4 | 4/20 | 4/20 | ж14 | fresh | 76 | Claude Opus 5.5 Medium |
| 🔴 | 59 | 10.4 | 4/20 | 4/20 | ж14 | fresh | 76 | Claude Opus 5.5 Low |
| 🔴 | 59 | 10.4 | 4/20 | 4/20 | ж14 | fresh | 76 | Claude Opus 5.5 High |
| 🔴 | 59 | 10.4 | 4/20 | 4/20 | ж14 | fresh | 76 | Claude Opus 5.5 XHigh |
| 🔴 | 59 | 10.4 | 4/20 | 4/20 | ж14 | fresh | 76 | Claude Opus 5.5 Max |
| 🔴 | 59 | 20.8 | 8/40 | 4/20 | ж7 | fresh | 76 | Claude Opus 5.5 Low Fast |
| 🔴 | 59 | 20.8 | 8/40 | 4/20 | ж7 | fresh | 76 | Claude Opus 5.5 Medium Fast |
| 🔴 | 59 | 20.8 | 8/40 | 4/20 | ж7 | fresh | 76 | Claude Opus 5.5 High Fast |
| 🔴 | 59 | 20.8 | 8/40 | 4/20 | ж7 | fresh | 76 | Claude Opus 5.5 XHigh Fast |
| 🔴 | 59 | 20.8 | 8/40 | 4/20 | ж7 | fresh | 76 | Claude Opus 5.5 Max Fast |
| 🔴 | 55 | 5.2 | 2/10 | 2/10 | ж14 | fresh | 94 | Claude Sonnet 5.5 Medium |
| 🔴 | 55 | 5.2 | 2/10 | 2/10 | ж14 | fresh | 94 | Claude Sonnet 5.5 Low |
| 🔴 | 55 | 5.2 | 2/10 | 2/10 | ж14 | fresh | 94 | Claude Sonnet 5.5 High |
| 🔴 | 55 | 5.2 | 2/10 | 2/10 | ж14 | fresh | 94 | Claude Sonnet 5.5 XHigh |
| 🔴 | 55 | 5.2 | 2/10 | 2/10 | ж14 | fresh | 94 | Claude Sonnet 5.5 Max |
|  | 54 | 3.9 | 1.5/7.5 | 1.5/7.5 | ж14 | new | - | Gemini 4 Hydrogen Low |
|  | 54 | 3.9 | 1.5/7.5 | 1.5/7.5 | ж14 | new | - | Gemini 4 Hydrogen Medium |
|  | 54 | 3.9 | 1.5/7.5 | 1.5/7.5 | ж14 | new | - | Gemini 4 Hydrogen High |
|  | 54 | 3.9 | 1.5/7.5 | 1.5/7.5 | ж14 | new | - | Gemini 4 Hydrogen XHigh |
| 🔴 | 50 | 26 | 10/50 | 10/50 | ж14 | fresh | 50 | Claude Fable 5 Low |
| 🔴 | 50 | 26 | 10/50 | 10/50 | ж14 | fresh | 50 | Claude Fable 5 Medium |
| 🔴 | 50 | 26 | 10/50 | 10/50 | ж14 | fresh | 50 | Claude Fable 5 High |
| 🔴 | 50 | 26 | 10/50 | 10/50 | ж14 | fresh | 50 | Claude Fable 5 XHigh |
| 🔴 | 50 | 26 | 10/50 | 10/50 | ж14 | fresh | 50 | Claude Fable 5 Max |
| 🔴 | 50 | 26 | 10/50 | 10/50 | ж14 | fresh | 50 | Claude Fable 5.1 Low |
| 🔴 | 50 | 26 | 10/50 | 10/50 | ж14 | fresh | 50 | Claude Fable 5.1 Medium |
| 🔴 | 50 | 26 | 10/50 | 10/50 | ж14 | fresh | 50 | Claude Fable 5.1 High |
| 🔴 | 50 | 26 | 10/50 | 10/50 | ж14 | fresh | 50 | Claude Fable 5.1 XHigh |
| 🔴 | 50 | 26 | 10/50 | 10/50 | ж14 | fresh | 50 | Claude Fable 5.1 Max |
|  | 50 | ? | - | - | ? | fresh | 100 | SWE-2 High |
|  | 50 | ? | - | - | ? | fresh | 100 | SWE-2 Medium |
|  | 50 | ? | - | - | ? | fresh | 100 | SWE-2 Max |
| 🔴 | 49 | 13 | 5/25 | - | ? | new | 100 | SWE-2.1 Ultrafast Low |
| 🔴 | 49 | 13 | 5/25 | - | ? | new | 100 | SWE-2.1 Ultrafast Medium |
| 🔴 | 49 | 13 | 5/25 | - | ? | new | 100 | SWE-2.1 Ultrafast |
| 🔴 | 49 | 13 | 5/25 | - | ? | new | 100 | SWE-2.1 Ultrafast High |
| 🔴 | 49 | 13 | 5/25 | - | ? | new | 100 | SWE-2.1 Ultrafast XHigh |
| 🔴 | 49 | 13 | 5/25 | - | ? | new | 100 | SWE-2.1 Ultrafast Max |
| 🟢 | 47 | 5.2 | 2/10 | 0.24/8.4 | ж10 | fresh | - | Kimi K3.1 Pro Max |
| 🟢 | 47 | 5.2 | 2/10 | 0.24/8.4 | ж10 | fresh | - | Kimi K3.1 Pro Low |
| 🟢 | 47 | 5.2 | 2/10 | 0.24/8.4 | ж10 | fresh | - | Kimi K3.1 Pro Medium |
| 🟢 | 47 | 5.2 | 2/10 | 0.24/8.4 | ж10 | fresh | - | Kimi K3.1 Pro High |
| 🔴 | 44 | 13 | 5/25 | 5/25 | ж14 | fresh | 70 | Claude Opus 5 Medium |
| 🔴 | 44 | 13 | 5/25 | 5/25 | ж14 | fresh | 70 | Claude Opus 5 Low |
| 🔴 | 44 | 13 | 5/25 | 5/25 | ж14 | fresh | 70 | Claude Opus 5 High |
| 🔴 | 44 | 13 | 5/25 | 5/25 | ж14 | fresh | 70 | Claude Opus 5 XHigh |
| 🔴 | 44 | 13 | 5/25 | 5/25 | ж14 | fresh | 70 | Claude Opus 5 Max |
| 🔴 | 44 | 26 | 10/50 | 5/25 | ж7 | fresh | 70 | Claude Opus 5 Low Fast |
| 🔴 | 44 | 26 | 10/50 | 5/25 | ж7 | fresh | 70 | Claude Opus 5 Medium Fast |
| 🔴 | 44 | 26 | 10/50 | 5/25 | ж7 | fresh | 70 | Claude Opus 5 High Fast |
| 🔴 | 44 | 26 | 10/50 | 5/25 | ж7 | fresh | 70 | Claude Opus 5 XHigh Fast |
| 🔴 | 44 | 26 | 10/50 | 5/25 | ж7 | fresh | 70 | Claude Opus 5 Max Fast |
| 🔴 | 44 | 10.4 | 4/20 | 4/20 | ж14 | fresh | - | Muse Wonder Minimal |
| 🔴 | 44 | 10.4 | 4/20 | 4/20 | ж14 | fresh | - | Muse Wonder Low |
| 🔴 | 44 | 10.4 | 4/20 | 4/20 | ж14 | fresh | - | Muse Wonder Medium |
| 🔴 | 44 | 10.4 | 4/20 | 4/20 | ж14 | fresh | - | Muse Wonder High |
| 🔴 | 44 | 10.4 | 4/20 | 4/20 | ж14 | fresh | - | Muse Wonder XHigh |
| 🔴 | 44 | 10.4 | 4/20 | 4/20 | ж14 | fresh | - | Muse Wonder Max |
|  | 43 | 2.6 | 1/5 | - | ? | fresh | 100 | SWE-2 Flash Medium Ultrafast |
|  | 43 | 2.6 | 1/5 | - | ? | fresh | 100 | SWE-2 Flash High Ultrafast |
|  | 43 | 2.6 | 1/5 | - | ? | fresh | 100 | SWE-2 Flash Max Ultrafast |
|  | 42 | 1.3 | 0.5/2.5 | - | ? | aging | 100 | SWE-1.7 Max |
|  | 42 | 1.3 | 0.5/2.5 | - | ? | aging | 100 | SWE-1.7 Medium |
|  | 37 | 0.26 | 0.1/0.5 | 0.1/0.5 | ж14 | fresh | 150 | Claude Haiku 5.5 Low |
|  | 37 | 0.26 | 0.1/0.5 | 0.1/0.5 | ж14 | fresh | 150 | Claude Haiku 5.5 Medium |
|  | 37 | 0.26 | 0.1/0.5 | 0.1/0.5 | ж14 | fresh | 150 | Claude Haiku 5.5 High |
|  | 37 | 0.26 | 0.1/0.5 | 0.1/0.5 | ж14 | fresh | 150 | Claude Haiku 5.5 XHigh |
|  | 37 | 0.26 | 0.1/0.5 | 0.1/0.5 | ж14 | fresh | 150 | Claude Haiku 5.5 Max |
|  | 35 | 3.6 | 2/6 | 2/6 | ж14 | fresh | 62 | Grok 4.7 Low |
|  | 35 | 3.6 | 2/6 | 2/6 | ж14 | fresh | 62 | Grok 4.7 Medium |
|  | 35 | 3.6 | 2/6 | 2/6 | ж14 | fresh | 62 | Grok 4.7 High |
|  | 35 | 3.6 | 2/6 | 2/6 | ж14 | fresh | 62 | Grok 4.7 XHigh |
|  | 33 | 1.3 | 0.5/2.5 | - | ? | aging | 100 | SWE-1.6 |
|  | 32 | 0.4 | 0.22/0.66 | 0.15/0.6 | ж12 | fresh | - | DeepSeek V4.1 Flash None |
|  | 32 | 0.4 | 0.22/0.66 | 0.15/0.6 | ж12 | fresh | - | DeepSeek V4.1 Flash Low |
|  | 32 | 0.4 | 0.22/0.66 | 0.15/0.6 | ж12 | fresh | - | DeepSeek V4.1 Flash High |
|  | 32 | 0.4 | 0.22/0.66 | 0.15/0.6 | ж12 | fresh | - | DeepSeek V4.1 Flash Max |
| 🟢 | 32 | 2.6 | 1.4/4.4 | 0.07/1.4 | ж3 | fresh | 85 | GLM-5.3 Low |
| 🟢 | 32 | 2.6 | 1.4/4.4 | 0.07/1.4 | ж3 | fresh | 85 | GLM-5.3 High |
| 🟢 | 32 | 2.6 | 1.4/4.4 | 0.07/1.4 | ж3 | fresh | 85 | GLM-5.3 Max |
| 🟡 | 31 | 3.6 | 2/6 | 2/6 | ж14 | fresh | 55 | Grok 4.6 Low |
| 🟡 | 31 | 3.6 | 2/6 | 2/6 | ж14 | fresh | 55 | Grok 4.6 Medium |
| 🟡 | 31 | 3.6 | 2/6 | 2/6 | ж14 | fresh | 55 | Grok 4.6 High |
| 🟡 | 31 | 3.6 | 2/6 | 2/6 | ж14 | fresh | 55 | Grok 4.6 XHigh |
| 🟢 | 28 | 0.29 | 0.15/0.5 | 0.15/0.5 | ж14 | fresh | 67 | GLM-5.3 Flash Low |
| 🟢 | 28 | 0.29 | 0.15/0.5 | 0.15/0.5 | ж14 | fresh | 67 | GLM-5.3 Flash High |
| 🟢 | 28 | 0.29 | 0.15/0.5 | 0.15/0.5 | ж14 | fresh | 67 | GLM-5.3 Flash Max |
|  | 23 | 2.38 | 1.32/3.96 | 0.1/5 | ж13 | fresh | 42 | DeepSeek V4 Pro High |
|  | 23 | 2.38 | 1.32/3.96 | 0.1/5 | ж13 | fresh | 42 | DeepSeek V4 Pro Max |
| 🟢 | 17 | 7.8 | 3/15 | 0.19/16 | ж12 | fresh | 49 | Kimi K3 Low |
| 🟢 | 17 | 7.8 | 3/15 | 0.19/16 | ж12 | fresh | 49 | Kimi K3 High |
| 🟢 | 17 | 7.8 | 3/15 | 0.19/16 | ж12 | fresh | 49 | Kimi K3 Max |
|  | 14 | 0.32 | 0.2/0.5 | 0.15/0.45 | ж12 | fresh | - | Nemotron 3.5 Super None |
|  | 14 | 0.32 | 0.2/0.5 | 0.15/0.45 | ж12 | fresh | - | Nemotron 3.5 Super Medium |
|  | 14 | 0.32 | 0.2/0.5 | 0.15/0.45 | ж12 | fresh | - | Nemotron 3.5 Super High |
|  | 12 | 1.32 | 0.6/2.4 | 0.5/2.2 | ж13 | fresh | 59 | Nemotron 3 Ultra None |
|  | 12 | 1.32 | 0.6/2.4 | 0.5/2.2 | ж13 | fresh | 59 | Nemotron 3 Ultra Medium |
|  | 12 | 1.32 | 0.6/2.4 | 0.5/2.2 | ж13 | fresh | 59 | Nemotron 3 Ultra High |
|  | 6 | 0.11 | 0.05/0.2 | 0.05/0.2 | ж14 | fresh | - | Nemotron 3.5 Lightning None |
|  | 6 | 0.11 | 0.05/0.2 | 0.05/0.2 | ж14 | fresh | - | Nemotron 3.5 Lightning High |
|  | 4 | 0.33 | 0.15/0.6 | 0.05/0.25 | ж6 | aging | - | GPT-OSS 120B Medium Thinking |
|  | ? | 0.2 | 0.14/0.28 | 0.05/0.27 | ж10 | fresh | 54 | DeepSeek V4 Flash High |
|  | ? | 0.2 | 0.14/0.28 | 0.05/0.27 | ж10 | fresh | 54 | DeepSeek V4 Flash Max |
|  | ? | 2.17 | 0.95/4 | 0.65/3.41 | ж12 | aging | 35 | Kimi K2.6 |
|  | ? | 2.17 | 0.95/4 | 0.6/3 | ж10 | fresh | 39 | Kimi K2.7 |
| 🟡 | ? | 2.25 | 0.75/4.5 | 0.75/4.5 | ж14 | aging | 83 | GPT-5.4 Mini Low Thinking |
| 🟡 | ? | 2.25 | 0.75/4.5 | 0.75/4.5 | ж14 | aging | 83 | GPT-5.4 Mini Medium Thinking |
| 🟡 | ? | 2.25 | 0.75/4.5 | 0.75/4.5 | ж14 | aging | 83 | GPT-5.4 Mini High Thinking |
| 🟡 | ? | 2.25 | 0.75/4.5 | 0.75/4.5 | ж14 | aging | 83 | GPT-5.4 Mini XHigh Thinking |
|  | ? | 2.6 | 1.4/4.4 | 0.62/2.42 | ж7 | fresh | 66 | GLM-5.2 High |
|  | ? | 2.6 | 1.4/4.4 | 0.62/2.42 | ж7 | fresh | 66 | GLM-5.2 Max |
|  | ? | 2.6 | 1.4/4.4 | 0.62/2.42 | ж7 | fresh | 66 | GLM-5.2 High 1M |
|  | ? | 2.6 | 1.4/4.4 | 0.62/2.42 | ж7 | fresh | 66 | GLM-5.2 Max 1M |
|  | ? | 2.6 | 1.4/4.4 | 0.62/2.42 | ж7 | fresh | 66 | GLM-5.2 No Thinking |
|  | ? | 2.6 | 1.4/4.4 | 0.62/2.42 | ж7 | fresh | 66 | GLM-5.2 No Thinking 1M |
|  | ? | 3.9 | 1.5/7.5 | 1.5/9 | ж17 | aging | 128 | Gemini 3.6 Flash Minimal |
|  | ? | 3.9 | 1.5/7.5 | 1.5/9 | ж17 | aging | 128 | Gemini 3.6 Flash Low |
|  | ? | 3.9 | 1.5/7.5 | 1.5/9 | ж17 | aging | 128 | Gemini 3.6 Flash Medium |
|  | ? | 3.9 | 1.5/7.5 | 1.5/9 | ж17 | aging | 128 | Gemini 3.6 Flash High |
| 🔴 | ? | 4.5 | 1.5/9 | 1.5/9 | ж14 | aging | 128 | Gemini 3.5 Flash Minimal |
| 🔴 | ? | 4.5 | 1.5/9 | 1.5/9 | ж14 | aging | 128 | Gemini 3.5 Flash Low |
| 🔴 | ? | 4.5 | 1.5/9 | 1.5/9 | ж14 | aging | 128 | Gemini 3.5 Flash Medium |
| 🔴 | ? | 4.5 | 1.5/9 | 1.5/9 | ж14 | aging | 128 | Gemini 3.5 Flash High |
| 🔴 | ? | 5.2 | 2/10 | 2/10 | ж14 | fresh | 71 | Claude Sonnet 5 Low |
| 🔴 | ? | 5.2 | 2/10 | 2/10 | ж14 | fresh | 71 | Claude Sonnet 5 Medium |
| 🔴 | ? | 5.2 | 2/10 | 2/10 | ж14 | fresh | 71 | Claude Sonnet 5 High |
| 🔴 | ? | 5.2 | 2/10 | 2/10 | ж14 | fresh | 71 | Claude Sonnet 5 XHigh |
| 🔴 | ? | 5.2 | 2/10 | 2/10 | ж14 | fresh | 71 | Claude Sonnet 5 Max |
| 🔴 | ? | 7.5 | 2.5/15 | 2.5/15 | ж14 | aging | 55 | GPT-5.4 No Thinking |
| 🔴 | ? | 7.5 | 2.5/15 | 2.5/15 | ж14 | aging | 55 | GPT-5.4 Low Thinking |
| 🔴 | ? | 7.5 | 2.5/15 | 2.5/15 | ж14 | aging | 55 | GPT-5.4 Medium Thinking |
| 🔴 | ? | 7.5 | 2.5/15 | 2.5/15 | ж14 | aging | 55 | GPT-5.4 High Thinking |
| 🔴 | ? | 7.5 | 2.5/15 | 2.5/15 | ж14 | aging | 55 | GPT-5.4 XHigh Thinking |
| 🔴 | ? | 7.8 | 3/15 | 3/15 | ж14 | aging | 45 | Claude Sonnet 4.6 |
| 🔴 | ? | 7.8 | 3/15 | 3/15 | ж14 | aging | 45 | Claude Sonnet 4.6 Thinking |
| 🔴 | ? | 7.8 | 3/15 | 3/15 | ж14 | aging | 45 | Claude Sonnet 4.6 1M |
| 🔴 | ? | 7.8 | 3/15 | 3/15 | ж14 | aging | 45 | Claude Sonnet 4.6 Thinking 1M |
| 🔴 | ? | 13 | 5/25 | 5/25 | ж14 | aging | 56 | Claude Opus 4.7 Medium |
| 🔴 | ? | 13 | 5/25 | 5/25 | ж14 | aging | 56 | Claude Opus 4.7 Low |
| 🔴 | ? | 13 | 5/25 | 5/25 | ж14 | aging | 56 | Claude Opus 4.7 High |
| 🔴 | ? | 13 | 5/25 | 5/25 | ж14 | aging | 56 | Claude Opus 4.7 XHigh |
| 🔴 | ? | 13 | 5/25 | 5/25 | ж14 | aging | 56 | Claude Opus 4.7 Max |
| 🔴 | ? | 13 | 5/25 | 5/25 | ж14 | aging | 76 | Claude Opus 4.8 Medium |
| 🔴 | ? | 13 | 5/25 | 5/25 | ж14 | aging | 76 | Claude Opus 4.8 Low |
| 🔴 | ? | 13 | 5/25 | 5/25 | ж14 | aging | 76 | Claude Opus 4.8 High |
| 🔴 | ? | 13 | 5/25 | 5/25 | ж14 | aging | 76 | Claude Opus 4.8 XHigh |
| 🔴 | ? | 13 | 5/25 | 5/25 | ж14 | aging | 76 | Claude Opus 4.8 Max |
| 🔴 | ? | 13 | 5/25 | 5/25 | ж14 | aging | 40 | Claude Opus 4.6 |
| 🔴 | ? | 13 | 5/25 | 5/25 | ж14 | aging | 40 | Claude Opus 4.6 Thinking |
| 🔴 | ? | 13 | 5/25 | 5/25 | ж14 | aging | 40 | Claude Opus 4.6 1M |
| 🔴 | ? | 13 | 5/25 | 5/25 | ж14 | aging | 40 | Claude Opus 4.6 Thinking 1M |
| 🔴 | ? | 15 | 5/30 | 5/30 | ж14 | aging | 57 | GPT-5.5 No Thinking |
| 🔴 | ? | 15 | 5/30 | 5/30 | ж14 | aging | 57 | GPT-5.5 Low Thinking |
| 🔴 | ? | 15 | 5/30 | 5/30 | ж14 | aging | 57 | GPT-5.5 Medium Thinking |
| 🔴 | ? | 15 | 5/30 | 5/30 | ж14 | aging | 57 | GPT-5.5 High Thinking |
| 🔴 | ? | 15 | 5/30 | 5/30 | ж14 | aging | 57 | GPT-5.5 XHigh Thinking |
| 🔴 | ? | 15 | 5/30 | 2.5/15 | ж7 | aging | 55 | GPT-5.4 No Thinking Fast |
| 🔴 | ? | 15 | 5/30 | 2.5/15 | ж7 | aging | 55 | GPT-5.4 Low Thinking Fast |
| 🔴 | ? | 15 | 5/30 | 2.5/15 | ж7 | aging | 55 | GPT-5.4 Medium Thinking Fast |
| 🔴 | ? | 15 | 5/30 | 2.5/15 | ж7 | aging | 55 | GPT-5.4 High Thinking Fast |
| 🔴 | ? | 15 | 5/30 | 2.5/15 | ж7 | aging | 55 | GPT-5.4 XHigh Thinking Fast |
| 🔴 | ? | 26 | 10/50 | 5/25 | ж7 | aging | 76 | Claude Opus 4.8 Low Fast |
| 🔴 | ? | 26 | 10/50 | 5/25 | ж7 | aging | 76 | Claude Opus 4.8 Medium Fast |
| 🔴 | ? | 26 | 10/50 | 5/25 | ж7 | aging | 76 | Claude Opus 4.8 High Fast |
| 🔴 | ? | 26 | 10/50 | 5/25 | ж7 | aging | 76 | Claude Opus 4.8 XHigh Fast |
| 🔴 | ? | 26 | 10/50 | 5/25 | ж7 | aging | 76 | Claude Opus 4.8 Max Fast |
| 🔴 | ? | 37.5 | 12.5/75 | 5/30 | ж6 | aging | 57 | GPT-5.5 No Thinking Fast |
| 🔴 | ? | 37.5 | 12.5/75 | 5/30 | ж6 | aging | 57 | GPT-5.5 Low Thinking Fast |
| 🔴 | ? | 37.5 | 12.5/75 | 5/30 | ж6 | aging | 57 | GPT-5.5 Medium Thinking Fast |
| 🔴 | ? | 37.5 | 12.5/75 | 5/30 | ж6 | aging | 57 | GPT-5.5 High Thinking Fast |
| 🔴 | ? | 37.5 | 12.5/75 | 5/30 | ж6 | aging | 57 | GPT-5.5 XHigh Thinking Fast |

**Cost/1M** — blended 0.6·input + 0.4·output $/1M; what the quota actually bills per token volume.  
**Ж** — fat coefficient: real OpenRouter compute per $1 of subscription at full quota burn (Pro ≈ ×14.5 issuance ÷ WS markup). Ж ≥ 10 → burn freely; Ж < 1 → paying OpenRouter directly beats the subscription.  
**Score** — Artificial Analysis coding/intelligence index via OpenRouter (0-100).  
**FREE** — quota-free promo as marketed by Windsurf (SWE). **PROMO** — discounted window, still token-priced.  
**WS $/1M** — Windsurf extra-usage prices; **OR $/1M** — OpenRouter reference. SWE scores are estimates.  
**Age** — release date from OpenRouter: new <1mo, fresh <6mo, aging <18mo, old ≥18mo.  
**TPS** — median output tokens/sec across OpenRouter providers (speeds.json snapshot).

