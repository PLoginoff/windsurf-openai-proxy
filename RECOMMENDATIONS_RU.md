# Рекомендации по моделям Windsurf

> Практические советы по подписке Windsurf Pro (ноябрь 2026) + полная таблица моделей.
> Регенерация таблицы: `npx tsx cli.ts recommend --all --md`; обновление TPS: `npx tsx cli.ts speeds`.
>
> **⚠ Март 2026:** Windsurf заменил **кредиты за промпт** на **квоту с тарификацией по токенам** (одно 7-дневное окно; «дневная квота исчерпана» в тексте ошибки — то же окно). Поле `creditsPerPrompt` в GetUserStatus — легаси; квоту жжёт именно цена **$/1M токенов** (колонка WS $/1M ниже). «1 кредит» больше не равен одному промпту — списывается ровно столько, сколько токенов съел запрос. У Pro недельный бюджет ≈ **$50** API-токенов (твой аккаунт: **$93**/нед).

## 🔥 Burn Rate квоты @ 100 запросов/день (статьи ~477k токенов/запрос)

> **burn_ratio** = (дневной расход) / (нед. квота / 7). **< 0.5 🟢** = запас есть, **0.5–1 🟡** = вписываешься, **1–2 🟠** = кончится до воскресенья, **> 2 🔴** = **ГОРИТ БЫСТРО**.

| # | Модель | ★ | ж | $/1M | $/100req | burn_ratio |
|---|--------|---|---|------|----------|------------|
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

**Коротко для 100 статей/день:** SWE-2x (бесплатно ∞), Nemotron Lightning / DeepSeek Flash / Nemotron Super / GLM-5.3 Flash / Haiku 5.5 / GPT-6 Luna (на грани 1 нед). Всё остальное 🔴 сгорает за часы.

---

## Что реально использовать

**Коротко:** SWE-2 — бесплатно; GLM-5.3 Flash / GPT-6 Luna / Claude Haiku 5.5 — дёшево на каждый день; GLM-5.3 Max — когда нужен фронтлайн-интеллект за ~$2.6/1M; Claude/GPT докупать в Extra-Usage — по рыночной цене.

1. **Бесплатная рабочая лошадка (`SWE-2 High ★50 free`):**
   - **0 квоты**, пока открыто промо-окно (бесплатные модели вообще не считаются против квоты).
   - Идеальна для рутины: правки, рефакторинг, изучение директорий, запуск инструментов, мелкие баги. Не жгите недельную квоту на простых задачах.
2. **Дёшево и умно (`GLM-5.3 Flash Max $`, `GPT-6 Luna $`, `Claude Haiku 5.5 $`):**
   - **DeepSeek V4 Flash** ~**$0.20/1M** blended — самый дешёвый на платформе.
   - **Claude Haiku 5.5** ~**$0.26/1M** — почти даром, и это Claude (150tps).
   - **GPT-6 Luna** ~**$0.26/1M** — второй пик по той же цене.
   - **GLM-5.3 Flash** ~**$0.29/1M** — лучшее соотношение квота/интеллект в семействе GLM. Быстрая и достаточно умная для основной работы в Zoo/Cline.
   - **Kimi K2.7** ~**$2.2/1M** — средняя цена, сильный ризонинг.
3. **Фронтлайн-интеллект (`GLM-5.3 Max ★75 $$`):**
   - **GLM-5.3 Max** ~**$2.6/1M** blended — топовый интеллект (★75), но в ~9 раз дороже Flash по output. Для действительно сложных задач; для рутины и тул-лупов — оверкилл.
   - **Claude Opus/Sonnet**, **GPT-5.4** — $5-15/1M blended. Только для архитектурных задач; поберегите недельную квоту.
4. **Extra-Usage после недельной квоты (доплата реальными $):**
   - **Можно покупать в Windsurf:** западные фронтлайны (**Claude Opus/Sonnet 5.5**, **GPT-5.4**, **Gemini 3.8 Flash**) — наценки нет, цены совпадают с OpenRouter и официальными API 1:1 (Claude Opus 5.5 — $4/$20 за 1M и там, и там).
   - **НЕ покупайте через Windsurf Extra-Usage:** китайские открытые модели (**GLM-5.3**, **GLM-5.2**, **Kimi K3**) — наценка **~18x на входных токенах** ($1.40/1M против $0.08/1M на OpenRouter). Кончилась квота — уходите на OpenRouter напрямую!
   - **Исключение:** **GLM-5.3 Flash** ($0.15/$0.5) — наценка ~2.5-3x на OpenRouter ($0.05/$0.2), но абсолютно дёшево. Быстрый запасной вариант, когда квота вышла.
   - **Исключение:** **Gemini 3.7/3.8 Flash** — WS $0.75/$3.75: в точности цена OpenRouter на 3.7 и *ниже* OR на 3.8 ($0.83/$4.13), ★76 интеллекта. Лучшая покупка в Extra-Usage, когда промо-окно закроется.

## Как растянуть недельную квоту

Квота считает **токены**, а не промпты — значит рычаг это размер контекста, а не число запросов:

- **Следите за контекстом.** Разговор на 1M токенов жжёт квоту в ~30 раз быстрее, чем на 30k. В агентских тулзах (Zed, Zoo/Cline) каждый тул-колл тащит весь системный промпт + историю — ресетьте чат, когда он распух, а не копите.
- **Не прыгайте между моделями.** Cache read в ~5 раз дешевле свежего input ($0.26 против $1.4 на GLM-5.3 Max). Смена модели = потеря кэша = перебиллинг всего контекста.
- **Ретраи бьют дважды.** Неудачный тул-колл с ретраем полного промпта — две дырки в квоте. Чините причину (например, кривой MCP-конфиг), а не гоняйте агент по кругу.
- **Короткие промпты.** `@`-упоминайте только нужные файлы; 20k input в ~4 раза дешевле 80k на той же модели.

Запускайте `npx tsx cli.ts recommend` в любой момент — получите живую картину по своему аккаунту.

## Текущие фавориты (ноябрь 2026)

> **Схема сделки:** Pro (~$15/мес) даёт ~$50/нед квоты ≈ **$217/мес внутренней валюты** — ×14.5 на твои деньги, *если выжигаешь её всю*. WS ещё и накручивает цены на отдельные модели против OpenRouter, поэтому **ж** сворачивает всё в одну цифру: **сколько реального OpenRouter-компьюта покупает каждый $1 подписки при полном выжигании квоты** = ×14.5 ÷ наценка (округлено до целого).

Автоматический отбор через `pickFeaturedUids` (`free`-семейства + топ-10 по **ж** и **★**):

| Модель | Ранг¹ | WS $/1M in/out | OR $/1M in/out | ж² | Почему здесь |
| --- | --- | --- | --- | --- | --- |
| **SWE-2.1 High** | ★52 | — | — | **∞** | Бесплатно (промо). Новая рабочая лошадка рутины — квоту не жрёт |
| **SWE-2 High Ultrafast** | ★47 | — | — | **∞** | Бесплатно (промо). Быстрые тул-лупы 100 t/s без расхода квоты |
| **SWE-2 Flash High** | ★45 | — | — | **∞** | Бесплатно (промо). Лёгкая модель для простых правок |
| **Gemini 3.8 Flash High** | ★31 | 0.75/3.75 | 0.83/4.13 | **ж16** | Промо → янв 2027. Цена *ниже* OpenRouter |
| **Gemini 3.7 Flash High** | ★31 | 0.75/3.75 | 0.83/4.13 | **ж16** | Промо → янв 2027. Та же скидочная цена |
| **Claude Fable 5.2 High** | ★65 | 8/40 | 8/40 | **ж14** | Топ-интеллект на платформе по честной рыночной цене 1:1 |
| **Gemini 4 Neon High** | ★62 | 3/15 | 3/15 | **ж14** | Новый Ultra-флагман Google по рыночной цене |
| **Gemini 4 Carbon High** | ★60 | 2/10 | 2/10 | **ж14** | Тяжёлый флагман Gemini 4 по цене Sonnet |
| **Claude Opus 5.5 High** | ★59 | 4/20 | 4/20 | **ж14** | Флагман Anthropic для сложного по цене 1:1 |
| **Claude Sonnet 5.5 High** | ★55 | 2/10 | 2/10 | **ж14** | Основная рабочая лошадка по рыночной цене (94 t/s) |
| **Gemini 4 Hydrogen High** | ★54 | 1.5/7.5 | 1.5/7.5 | **ж14** | Быстрая модель линейки Gemini 4 по рыночной цене |
| **Gemini 4 Argon High** | ★51 | 2/10 | 2/10 | **ж14** | Промо-окно, до 1M выходных токенов, минимум галлюцинаций |
| **Claude Fable 5.1 High** | ★50 | 10/50 | 10/50 | **ж14** | Тяжёлый ризонер по честной цене 1:1 |
| **Claude Haiku 5.5 High** | ★37 | 0.10/0.50 | 0.10/0.50 | **ж14** | Быстрый и копеечный Claude (150 t/s) по рыночной цене |
| ⚠️ **GLM-5.3 Max** | ★32 | 1.40/4.40 (кэш 0.26) | 0.07/1.40 | **ж3** | Большая наценка на свежий инпут — использовать только с прогретым кэшем |

¹ ★ = целочисленный индекс Artificial Analysis через OpenRouter (0-99). ² **ж** (жир-коэффициент) = целочисленный объём реального OpenRouter-компьюта на каждый $1 подписки при полном выжигании квоты = (квота ≈$217/мес ÷ $15/мес) × (цена OR ÷ цена WS) ≈ ×14.5 ÷ наценка.

**Правило выбора по ж:** **ж ≥ 10** → жир — жги смело: каждый $ подписки покупает ≥$10 реального OpenRouter-компьюта. **1 ≤ ж < 10** → всё ещё выгоднее прямого OpenRouter, но слабо: каждый доллар квоты покупает тут лишь ж÷14.5 от того, что купил бы на модели с честной ценой — жечь только излишек квоты. **ж < 1** → подписка ПРОИГРЫВАЕТ прямому OpenRouter (GLM-5.3 Max на свежем инпуте: ж0.8) — дефицитную квоту туда не жечь. Живой ж по каждой модели: `npx tsx cli.ts recommend` (нужен доступный OpenRouter).

**Правило большого пальца:** квоту жжём на Claude/GPT/Gemini/Grok (×1.0 — полная субсидия). Китайские опен-весы через WS — только как Flash-фолбэки; как только квота вышла — сразу на OpenRouter напрямую, потому что WS Extra-Usage на GLM Max = платить ×18 наценку живыми деньгами.

## Все модели

> Снапшот плана **Pro**, 209 моделей, сгенерировано 2026-11-28.
> Регенерация: `npx tsx cli.ts recommend --all --md`.
> **Март 2026:** кредиты за промпт упразднены — квота биллит токены. «Cost/1M» — главный показатель.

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

**Cost/1M** — смешанная цена 0.6·input + 0.4·output $/1M; именно её квота и биллит с марта 2026 (токены, не промпты).  
**Ж** — жир-коэффициент: сколько реального OpenRouter-компьюта покупает каждый $1 подписки при полном выжигании квоты (Pro ≈ ×14.5 ÷ наценка). Ж ≥ 10 → жги смело; Ж < 1 → прямой OpenRouter выгоднее подписки.  
**Score** — индекс coding/intelligence от Artificial Analysis через OpenRouter (0-100).  
**FREE** — бесплатное промо, как его подаёт Windsurf (линейка SWE). **PROMO** — скидочное окно, тарификация по токенам сохраняется.  
**WS $/1M** — цены Windsurf Extra-Usage; **OR $/1M** — ориентир OpenRouter. Оценки SWE — ручные.  
**Age** — дата релиза из OpenRouter: new <1мес, fresh <6мес, aging <18мес, old ≥18мес.  
**TPS** — медиана скорости генерации (токенов/сек) по провайдерам OpenRouter (снапшот speeds.json).
