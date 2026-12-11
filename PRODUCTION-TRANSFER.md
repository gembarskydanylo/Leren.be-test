# Production transfer · TEST-007 · v102

Approved explicitly by the user on 26 October 2026. Source: Leren.be-test 7f47b45a7a101a4a961cd54741a53a52d8105a0d (TEST-007 v95), including subsequent provenance notes from 21a5843. Production baseline: 74ad2c4.

Transferred: illustrated Ukrainian student cat, welcome/resume, route/exercise hints, teacher labels, supportive retry, thirteen distinct gifts and celebration cards, reduced-motion support, offline assets, four-language release notes.

Required dependencies: the course route engine/UI from TEST-002 and achievements core/UI from TEST-006. The production route is generated from the current production DATA/curriculum (204 lessons, 885 cards), preserving existing IDs and exam additions. The route's beta personal coach and post-lesson dialogue integrations are omitted; TEST-003/004/005 are not transferred. AI exam/chat/voices remain production's current versions.

Production keeps its own Firestore three-way merge and currentDocument.updateTime CAS, account deletion, push, exam module and diphthongs. No beta cloud envelope or beta results are imported. New production keys: leren_path_v1, leren_path_rewards_v1, leren_achievements_v1; existing sync policy includes these. A route merge combines results but retains the current device's resumable lesson rather than merging incompatible answer arrays. No Firebase rule, API key or Worker changes.

Points: existing production scoring retained; route earns +5 per correct answer above a previous best. Reinforcement/giving gifts earns no additional XP. Existing score unlocks corresponding gifts on first load without a barrage of celebration dialogs. Backup v2 includes route, route XP ledger and gifts; old score/store backups remain accepted. Achievements collection is persistent; giving a gift is a visual reaction, not an equipment/room system.

Offline cache: v102, all 61 assets preloaded, including the ~2 MB original transparent cat atlas. Original generation prompts/provenance: img/mascot/ASSETS.md. The illustration atlas/CSS are not a 3D engine.

Checks and deployment receipt: TESTING-JOURNAL.md. Rollback: restore the previous production source with a NEW higher cache/release version; do not erase user progress keys or roll cache versions backwards.

## UI follow-up - v104
User-requested compact mobile layout published 26 October 2026 (4ee9505 / 124d23c): single-row navigation, More menu, expandable placement explanation, progress meter, two-column answers and reduced spacing. Main site verified at 390px; local 320px Ukrainian/Arabic layouts fit above the dock. No learning-data migration or score changes. See TESTING-JOURNAL.md for deployment/check details.

## UI-107 - Focused learning home
Explicitly approved for production by the user on 26 October 2026. Latest production v106 retained as the base; beta untouched. New focused-home module plus route UI, shared speech button integration and responsive navigation. Existing IDs/keys/account and cloud contracts unchanged; no data migration. JS/CSS are in the v107 offline cache. Decisions, checks, limitations and rollout receipt: UX-REVIEW-2026-10-26.md and TESTING-JOURNAL.md.
Final polish release is v108 (7d29f79), including whole-illustration fitting. UI/route JavaScript URLs remain v107; focused CSS/cache/release are v108. No additional migration. Deployment receipt in TESTING-JOURNAL.md.

## UI-109 — Illustrated Tests library
Production-only follow-up requested 26 October 2026. Main Tests entry now groups A1.1 topics 1–6 / 7–12 (A1.2: 1–4 / 5–8), with three generated cat scenes, a progress summary and optional combined tests. Existing tests, IDs, saved bests, pronunciation and gated A1.2 access retained. Four new stable block IDs use existing personal-best scoring and sync; no account/data migration. Source: modules/test-library; assets/prompts: img/tests/ASSETS.md; validation and rollout receipt: TESTING-JOURNAL.md. Beta untouched.
UI-109 shipped as ed3e4f7; Pages deployment40380479285 succeeded. All seven changed live code/image files match the validated source; release/cache109. Final live evidence and checks are recorded in TESTING-JOURNAL.md.

## UI-110 — Home polish
User-requested production visual follow-up to109: remove accidental focus rectangles from programmatically focused headings, brighten/shadow the home CTA, quiet upcoming topics, double topic meter thickness and reduce cat caption emphasis. CSS-only behaviour change, no migrations. Previous look is preserved in baseline432ad75; rollback must publish a new higher cache version. Validation/receipt in TESTING-JOURNAL.md.
UI-110 published as ae43a72; Pages run40387074746 succeeded. All three changed live source files match the validated release. Prior look remains in432ad75 (v109); restore only this visual patch with a higher cache version if requested.

## UI-111 — Game-card art
Production follow-up requested26 October2026. Replace Games hub emoji icons with12 distinct orange-student-cat scenes consistent with the Tests artwork. Source styles: modules/game-gallery/style.css; project images and exact prompts: img/games/ASSETS.md and generation-v111.json. Two/three-column responsive gallery; existing game callbacks, records, XP, voices and account data preserved. Cache/release111,85 offline assets. Baseline7b13407 includes the independent Telegram bot commit, preserved unchanged. Validation/publication receipt: TESTING-JOURNAL.md.
UI-111 published as43f84da; successful Pages run40413762071. All15 live HTML/worker/style/image files match the validated source; all12 game images loaded on the live mobile page. Records, game logic and selected teacher labels retained. Final receipt/screenshots: TESTING-JOURNAL.md.

## UI-114 — Word builder art and nouns
27 October2026, based on production7edbbc4. New cat-with-letter-tiles cover and54 total illustrated nouns (12 additions); original42 keys and leren_wb_v1 stats retained. Matching native SVG additions inside the game; pen/pencil distinction fixed. Existing Peter/Dafna audio covers all12 new nouns. v113 compact Next behaviour and newer lesson/AI work preserved. Release/cache114; word-builder JS114, CSS113. Assets/prompts: img/games/wb-v114.json and ASSETS.md. Checks/receipt: TESTING-JOURNAL.md.
UI-114 published as5d91907, successful Pages run40465124797. All5 changed live source/image files match the validated release. Live new cover and game launch checked without answering or changing the sample production score. Receipt: TESTING-JOURNAL.md.

## UI-171 — TEST-019 first run → first lesson (transferred)
Transferred from Leren.be-test TEST-019 on the user's approval. No migration: only the new key leren_start_known_v1. Not transferred with it: modules/home-v2 (TEST-016) — production keeps its own banner and course switch, which now carry the plain-words level names and the CEFR sentence. Rollback: revert the merge and release 227 (cache version) so phones pick it up.

## Book 2 words — A1.2 «🏠 Wonen en diensten» · release candidate 296 · not transferred yet
Owner's answers of 7 December 2026: work in Leren.be (branch `claude/book-words-winkels`, Draft PR, no merge, nothing on lerenbe.com); of the 9 sensitive words only «het wapen»; structure A1.2 «🏠 Wonen en diensten» with blocks Wonen, Afval, Gezondheid, Diensten, at most 24 cards per theme. Leren.be-test is no longer updated.

What moves: `modules/book-words/data.js` (new, loaded with `defer`), `course-curriculum.js` (`extend()` for a chapter that arrives later, topic picture override), `app.js` (`bookWordsApply()` at the start of `start()`, a shared card counted once in `allItems`/`allVocab`, the BE/NL note under the meaning), `modules/design-system/learning.css` (`.word-note`), `modules/focused-home/ui.js` (chapter picture from `topicInfo().image`, `data-chapter` on the topic tile), `modules/test-library/ui.js` (A1.2 block «17–20»), `dict/src/20-boekje-2.tsv` + rebuilt `dict/nl.json` (+264 entries), `index.html`, `sw.js` (+1 offline file), `tests/book-words-browser.cjs`, version pins and test expectations (A1.2: 17 chapters, 5 test blocks); `tests/v3/tools/test-043/content-audit.cjs` accepts a card shared by two lessons when it is the same object.

Progress: existing card IDs are untouched; 67 existing cards are referenced by ID (same object, same progress). New cards use fixed `bw_` IDs. The chapter test has its own ID (`course_wonendiensten_v2`). No storage migration.

Before publishing: the pictures (table «слово → файл» for approval; 151 new pictures and 99 repeats inside a theme still to make one by one with the owner's «так»), book 1 (`book-words-p6-40.tsv`, not received yet: its shared words will refer to the `b1`-tagged cards), and the release number (296 is a candidate; TEST-051 = 294 and «In welke bak?» = 295 are open too; whichever is published later takes a new number; 293 stays reserved for the rollback).

## TEST-052 — release 297 (integration of candidates 294 / 295 / 296 + overnight quality upgrade) · 9 December 2026
Owner's TEST-052 brief (8 Dec): autonomous overnight work, publication allowed after the critical checks; 293 stays reserved for the emergency rollback of 292; old numbers are not reused.

What moves: everything of #91 (TEST-051: audio manager, lesson automation, Lexi states, image catalog), #92 («In welke bak?») and #93 (book 2, A1.2 «🏠 Wonen en diensten») — see their entries above — plus: `modules/card-art/check.js` (new, defer; hides wrong pictures per card), `app.js` (picture check at start, questionPicture, answer pictures after the answer in listening / review, synonym-safe distractors, lesson flow: auto-next and requeue, spell-the-word only with exact pictures), `modules/card-art/art.js` (per-card 3D), `modules/learning-path/ui.js` (neutral card, synonym-safe options), `modules/course-player/ui.js` (neutral card, check on EN / FR packs), `modules/companion/*` (Lexi correct / support), `modules/design-system/learning.css`, `modules/book-words/data.js` (zijaanzicht = profiel, bon = boete), `index.html`, `sw.js` (`leren-be-v297`, +3 files). Data and tools only (not loaded by the app): `data/picture-audit.json`, `data/picture-library.json`, `tools/images/*.cjs`, `docs/image-generation/test-052/`.

Progress: no storage migration. Card IDs unchanged. New keys: `leren_audio_prefs` (TEST-051 audio settings; it reads the older `leren_auto_speech`), `leren_afval_v1` (game progress); the TEST-051 prototype page only: `leren_proto051_*`. Nothing personal; all stay on the device. A card's hidden picture changes nothing in its progress.

Rollback: forward only — publish the content of 7c3b3e23 (292) under a NEW number 298 (new Service Worker cache name), never by re-using 292 / 293 / 294–296. Backup branch: `backup/pre-test-052`.
Published 9 December 2026 ≈ 00:20 (Europe/Brussels): PR #94 merged at the tested SHA f3989559 (CI success, run 48180362646) → main 18105f7a; GitHub Pages deploy success; live `sw.js` = `leren-be-v297`, app files byte-identical to main; production smoke test with a synthetic learner passed. Worker, Firebase Rules, Firestore and DNS untouched.

## TEST-053 — release 298 (voice, audio & learning experience) · 9 December 2026
Owner's TEST-053 brief (9 Dec): fix BUG-001 (auto speech), BUG-002 (auto-advance), BUG-003 (Lexi does not recognise Ukrainian); publication allowed after the critical checks.

What moves: `modules/audio-manager/audio.js` (blob: unlock silence, duplicate guard, `advance()` planner with Fast / Normal / Slow / Manual), `app.js` (auto speech in study / review / answers, manifest wait, «enable sound» gate, lesson flow through the planner, speed setting, Lexi microphone language and errors), `modules/learning-path/ui.js`, `modules/course-player/ui.js` (planner, own voice language, setting respected, stop on close), `modules/lexi/chat.js`, `chat.css`, `copy.js` (microphone-language switch, listening state, error messages), `modules/design-system/learning.css`, `index.html`, `sw.js` (`leren-be-v298`, byte ranges for cached audio).

Progress: no storage migration; card IDs and learning data unchanged; nothing is cleared. `leren_audio_prefs` gains `advance` (old `autoAdvance` false → `manual`, otherwise `normal`). New key `leren_lexi_mic_v1` (microphone language choice; device only). No voice is recorded or stored.

Rollback: forward only — publish the content of 1235083b (297) under a NEW number (299 or the next free one), never by re-using 292–298. Backup branch: `backup/pre-test-053`.
Published 9 December 2026 ≈ 14:30 (Europe/Brussels): PR #96 merged at the tested SHA 640b1b85 (CI success, run 48305402569) → main 87ce5103; GitHub Pages deploy success (run 48311825386); live `sw.js` = `leren-be-v298`, changed app files byte-identical to main; production smoke test with a synthetic learner passed. Worker, Firebase Rules, Firestore and DNS untouched.
