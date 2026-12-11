# Release 292 · Conversation Engine 2.0

Status: **Draft PR. Not merged and not deployed.** Base: production `main` 51926e6d (release 290), merged into the branch. Branch: `ccr-6a1ddd5b-744uu4`.
Merging to `main` also deploys the Worker (`deploy-worker.yml` runs when `tools/ai-worker.js` changes) and the site. Do not merge without the owner's explicit permission.
Number: **292**. 291 stays reserved for the emergency rollback of production 290 (`docs/RELEASE-290.md`, `tools/release-288/rollback.cjs 291`); `tests/migration-progress-288.cjs` now checks 279 / 284 → 292 and 292 → that rollback.

## 1. Reported problems → root causes → fixes

| # | Report | Root cause (code) | Fix |
|---|---|---|---|
| 1 | «Hoe heet je? Ik heet Danylo!» is rejected | `content.js` `checkResponse`: one regex anchored at the start of the whole answer (`^(ik heet…) .+`). An echoed question, a short answer («Danylo.») or a one-letter slip («Ik het») never matched | New `engine.js`: the answer is split into sentences, an echoed coach line is set aside with a gentle tip, then accept patterns, short answers (`name`, `spelling`, `yesno`), Flemish forms, one-letter slips in key words, known verb-form slips, off-topic detection and negation |
| 2 | Checking is too rigid | Only two outcomes, `ok` / `unconfirmed`. `unconfirmed` blocked the conversation | Five statuses: `correct`, `correct_with_minor_errors`, `needs_clarification`, `off_topic`, `unverified`. `unverified` is never counted as wrong: the learner continues; the AI checks it only with consent and a connection |
| 3 | Lesson words don't match the dialogue (`comm:phrases:20`) | Dialogues were keyed by **chapter** (`SCENARIOS[lesson.chapter]`): all 347 lessons used one of 37 three-turn dialogues | `lessons.js`: dialogues keyed by **lesson id**, built on that lesson's words. `comm:phrases:20` now practises «geen probleem», «mag ik…?», «ik weet het niet», «spreekt u Engels?», «een moment, alstublieft» |
| 4 | «Ik heet Anna» (the sample) in the summary as the learner's answer | `core.js` `useExample()` stored `current().sample` as the pending answer, and `next()` pushed it into `replies` | The sample is only help (hint 2). Answers are stored as typed; a skipped turn is stored empty and marked `skipped`. Tested: the sample never appears among the answers |
| 5 | Large buttons | Hints, listen and actions were full-width `lp-button`s | Icon buttons (🔊 🎤 ✕) 44–48 px, hint chips, inline input row (textarea · mic · send) |
| 6 | No conversation history | Only the current question was rendered | Chat history: coach on the left, learner on the right, status mark per answer |
| 7 | Skeleton screen | **Not reproduced** on main, on this branch or in the screenshots/video frames we have. Nothing in the conversation module renders a skeleton | Needs the exact screen and steps. The conversation view renders synchronously from local state; no network wait |
| 8 | XP / statistics / saving | Conversations add no XP (by design since TEST-050). «Saved» was shown from `persistent`, which starts `true` before any write | XP economy unchanged (no extra points; tested). «Saved» shows only after `localStorage.setItem` succeeded (`lastSaved`); a failed write says so |
| 9 | Only 3 turns | `3` hard-coded in `core.js` (restore), `ui.js` («/ 3»), `learning-path/ui.js` (`beginTalk`, `talkOpen`, focus bar) and the focus-mode Lexi text («Коротка розмова з 3 реплік») | Turn count comes from the dialogue: 5–6 for lesson dialogues, 3 for chapter dialogues |
| 10 | Long «unconfirmed» message | One fixed paragraph | One short line per status |
| 11 | Repeated «Hallo / Hoe heet je / Hoe gaat het» after different lessons (video) | Same as #3: every «Знайомство» lesson (questions, alphabet…) got the `comm` chapter dialogue. Audit: in **195 of 347** lessons fewer than 20 % of the lesson's words appear in their dialogue | 11 lesson dialogues (all 9 «Знайомство» lessons + both «Займенники» lessons). A lesson without its own dialogue gets its chapter dialogue **labelled «Повторення теми»** with a note, and **only once per chapter** — never again after another lesson. Full table: `CONVERSATION-COVERAGE-292.md` |

## 2. Architecture

```
content.js   chapter dialogues (37 × 3 turns, 4 languages), grammar RULES          ← unchanged data, one flag added
engine.js    evaluate(turn, text) → {status, corrected?, reason, echo?, fix?, rule?}  ← new, pure, no DOM, no network
lessons.js   LESSON_DIALOGS[lessonId], dialogFor(lesson), dialogVariant, dialogWords ← new
core.js      state v2 (persisted in leren_path_talk_v1, excluded from account sync)
ui.js        chat view, voice, feedback, summary
learning-path/ui.js  talk gate, entry points, focus bar
app.js       bridge: listen nl-BE → nl-NL fallback, aiCheck (consent + online), speech rate
tools/ai-worker.js   mode "check"
```

**Evaluation pipeline (`engine.js`)** — normalise (NFKC, case, punctuation, Flemish forms: `goeiemorgen`, `alsteblieft`, `merci`, `dankjewel`…) → set aside an echoed coach line (also one sentence of a longer line; a line that itself fits is kept, e.g. «Tot morgen!») → known verb-form fixes (`ik bent → ik ben` …) → accept pattern per sentence → negation (only where a positive statement is asked: name, greeting, thanks…) → turn notes (right phrase, wrong situation: «Goedenavond» at 08:00 → accepted with «Goedemorgen!») → allowed short answers → one-letter slip in a key word, accepted only if the fixed sentence then fits and is not negated → answers to other questions (`off_topic`) → otherwise `unverified`. Fuzzy matching is never the only criterion.

**State v2** — `{version:2, lesson, variant, prefs:{auto, rate}, index, stage:'question'|'feedback'|'summary', hint, example, draft, pending, replies:[{text, status, assisted, hints, example, skipped, ai, corrected?}], corrections, completed}`. A v1 state is migrated (finished lessons, review list, unfinished conversation; an old repeat/transfer stage asks the question again). Corrupt/foreign values are dropped field by field.

**AI check** — only for `unverified`, only when `aiCheckAllowed()` (AI consent 18+, online, Lexi available). Sends the coach line, the sample and the answer (≤ 200 chars each) — no profile, notes, name or history. Timeout 12 s. The answer must match `{status, feedback, suggestedAnswer, explanation}` (client `validateAi`, worker schema). A result for another turn or a changed answer is ignored. Any failure → stays `unverified`, no penalty. Worker: the request uses the learner's daily quota like other modes and is refunded when no verdict is delivered; **an unknown `mode` is now refused (400)** instead of silently becoming a paid chat.

**Voice** — the coach's TTS is stopped before recognition starts; the transcript goes into the editable field, never sent automatically; an echoed question at the start of the transcript is removed (unless it is itself the answer); `not-allowed` → microphone-permission message; offline → «type your answer»; nl-BE first, nl-NL if the browser lacks nl-BE. Pronunciation is never scored from text.

**UX** — Enter sends (Shift+Enter = new line); autoscroll to the newest message; the input scrolls above the phone keyboard on focus; optional auto read-aloud of each coach line (🔈/🔊) and speed 0.7× / 0.85× / 1× (recorded audio and device voice), remembered on the device; repeated runs of a finished lesson use alternative coach lines where written (`alt`).

## 3. Tests

| Test | What it covers |
|---|---|
| `tests/lesson-conversation.cjs` (rewritten) | the «Hoe heet je?» regression table (18 answers × 2 dialogues), other dialogues, all 157+ turns and 4 languages, state v2, v1 migration, corrupt/blocked/full storage, UI in a small DOM (history, TTS stopped before the mic, no auto-send, echo, AI via bridge only, skip/exit/resume, summary), variants, preferences, dialogues not copies, offline assets |
| `tests/conversation-check-worker.cjs` (new) | Worker `check`: verdict shape, no personal data in the prompt, failed checks free, empty / unknown mode refused, markup neutralised, chat without mode unchanged |
| `tests/conversation-path-browser.cjs` (new) | Chromium (emulated phone, **not a physical device**): the reported answer in the real app, Enter, reload restore, four lessons → four different dialogues, chapter dialogue offered once, 360×780 / 360×420 (keyboard-sized) / Arabic RTL, no AI call without consent |
| updated | `test050-rc-browser` (lesson → conversation → result), `test050-guided-browser` (dialogue length), version pins (292) in `sw-install`, `header-language`, `first-lesson`, `learning-path`, `test050-guided`, `test050-focus-browser`, `v3/suite/home-v2` |

Regression table «Hoe heet je?»:

| Answer | Status |
|---|---|
| Ik heet Danylo. / Mijn naam is Danylo. / Ik ben Danylo. / IK HEET DANYLO!!! | correct |
| Danylo. | correct (short answer; full sentence shown) |
| Hoe heet je? Ik heet Danylo! | correct + tip «no need to repeat the question» |
| Ik het Danylo. | correct_with_minor_errors → «Ik heet Danylo.» |
| Ik woon in België. | off_topic |
| Ik heet niet Danylo. | needs_clarification (denial) |
| Hoe heet je? | needs_clarification (only the question) |
| empty | not sent |
| offline + an answer the app cannot judge | unverified, continue without penalty |

## 4. Performance budget

Unchanged (`tests/v3/suite/perf-budget.cjs`: ≤ 760 KB gzip render-blocking, ≤ 45 KB styles). After merging production `main` (release 290, lazy course player and lazy English/French data) the first screen is **711 KB** gzip (43 scripts 648 KB, 13 styles 33 KB, html 29 KB). The new `engine.js` (4.4 KB) and `lessons.js` (~13 KB) load with the first screen because `app.js` restores an unfinished conversation synchronously; loading the dialogue data on demand is a possible follow-up.

## 5. Not done / risks

- **336 of 347 lessons still use their chapter dialogue** (now labelled and offered once per chapter). Writing and checking lesson dialogues for them is content work for the next releases; priority list = lessons with < 20 % overlap in `CONVERSATION-COVERAGE-292.md`. «Питання 3/3» (welk/welke) has its own dialogue, but its answers use words taught later, so the talk gate only offers it once those are known.
- Long practice (10–15 turns) is not built; free AI conversation stays available from the summary (existing Lexi).
- Grammar explanations exist for 7 rules (4 languages); other slips are reported by the AI check only.
- Real-device checks (Android/iOS microphone, keyboard, TTS) were **not** done here; only emulated Chromium.
- Possible conflicts with open PR #87 (`learning-path/ui.js`).
- Merge = Worker deploy: the client only calls `mode:"check"` after the new Worker is live (an old Worker would treat it as a chat); keep site and Worker in the same merge.

## 6. Rollback

Revert the merge commit of this PR (one commit range, no data migration needed back: a v2 conversation state is dropped by the v1 code, which only affects an unfinished conversation; finished lessons and XP live elsewhere). Worker: redeploy the previous `tools/ai-worker.js` (version `2026-11-21-lexi-3.0-proposed`).

## Screenshots (emulated 390×844, Chromium)

`release-292/before-phone-2-feedback.png` → `release-292/after-phone-2-feedback.png` (the reported answer), `before-phone-3-summary.png` → `after-phone-3-summary.png`, `after-phone-dark-1-question.png`, `before-desktop-2-feedback.png` → `after-desktop-2-feedback.png`.
