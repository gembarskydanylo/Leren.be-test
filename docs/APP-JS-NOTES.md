# app.js · notes moved out of the render-blocking script

Long explanatory comments moved here in release 279 to keep the first-screen budget (tests/v3/suite/perf-budget.cjs, 760 KB gzip). Each section starts with the comment line that stays in `app.js`.

## Device speech. Chrome can hang: after a blocked call (speech before the first tap → "not-allowed") o

```js
// Device speech. Chrome can hang: after a blocked call (speech before the first tap → "not-allowed") or a cancel()
// it may stay "speaking" forever and never start anything again. So: never speak before the first tap, give cancel()
// a moment, keep the utterances referenced (Chrome drops events of collected ones), and if nothing starts within
// 2.5 s reset the queue and retry once with the default voice; if that fails too, tell the learner how to fix it.
```

## AI CHAT with {N} (hidden until AI_ENDPOINT is set; server: tools/ai-worker.js)

```js
// ========== AI CHAT with {N} (hidden until AI_ENDPOINT is set; server: tools/ai-worker.js) ==========
// For local testing of tools/ai-worker.js: localStorage.leren_ai_endpoint="http://localhost:8787" (works on localhost only).
// TEST-031 · Lexi (app/modules/lexi/engine.js) is the one AI tutor: every AI request below goes through LerenLexi, which
// adds the identity, the minimal learning context and the scenario, and keeps the beta snapshot off the production AI
// (prodServices(): lerenbe.com without the leren-env=beta marker). A local endpoint works on localhost only (tests).
```

## Opens Lexi from anywhere (UI contract): scenario free | grammar | roleplay | lesson | speaking; ctx:

```js
// Opens Lexi from anywhere (UI contract): scenario free | grammar | roleplay | lesson | speaking; ctx: {topic, lesson, question, answer, scene, send}.
// TEST-032: this is the chat designed in TEST-030 (modules/lexi/chat.js, generated from design-lab/test-030/lexi by
// tools/lexi-ui-port.cjs), loaded on first use and shown full screen over the app in a shadow root (its styles cannot
// touch the app, the app's cannot touch it). It talks only to LerenLexi; XP, the mistakes list and notes keep the rules
// of the old chat. The A1.1 speaking exam and the exam writing check keep their own screens (aiStartExam / askStartExam).
```

## OTHER LANGUAGES: English (and later French/German) lessons and exams feed the shared progress

```js
// ========== OTHER LANGUAGES: English (and later French/German) lessons and exams feed the shared progress ==========
// Same rules as the Dutch route: points only for answers above the learner's own best in that lesson (+5 each) or in
// that exam skill (+10 each, like Toets), recorded in the course's own rewards key (leren_path_rewards_v1@en) and
// granted with a record key (p@en:…, x@en:…) so two devices never count the same lesson twice (sync keeps the
// maximum per record key). Minutes, the daily goal and the streak count by themselves: the course player opens on top
// of the route screen, which is a learning screen. The Dutch rewards key and the Dutch route are never touched.
```

## TEXT GAPS: no glued words when the page is read as plain text

```js
// ========== TEXT GAPS: no glued words when the page is read as plain text ==========
// Labels and hints, numbers and units, titles and counters are separate elements that the layout keeps apart (flex/grid
// gaps, separate lines). Their markup has no space between them, so copy & paste, reader modes, search snippets, some
// screen readers and text audits read them glued together: "0балів", "Автоозвученняслово", "(скоро)Вивчено", "ui1 / 3".
// One ordinary space is added between such neighbours — only where the layout ignores it (a flex or grid parent, or two
// block-level neighbours), so nothing moves on screen. It runs on the whole page and on everything the app renders later.
```

<!-- release 285: more notes moved here to keep the first screen within 760 KB -->

## LerenBe 273 (Codex P1-01, words): a second open tab used to overwrite the word progress with its own

```js
// LerenBe 273 (Codex P1-01, words): a second open tab used to overwrite the word progress with its own older copy. Before a
// save, what another tab wrote since this tab last read or wrote poly_progress is merged in against that last common copy
// (LerenMerge.wordsMerge, the rule of account sync: the newer answer decides the schedule, both tabs' new answers count).
```

## every XP gain goes through here

```js
// every XP gain goes through here
// key: a record grant (route lesson, test, exam part, weekly bonus) that must count once on all devices; no key: a new event.
// LerenBe 276: points are granted only when the ledger was written. A refused write leaves the score as stored (no
// points that exist only in this page) and returns false; inside progressTx the whole commit is then rolled back.
```

## ---- LerenBe 276: one commit for a finished lesson (Codex NO-GO of 275) ----

```js
// ---- LerenBe 276: one commit for a finished lesson (Codex NO-GO of 275) ----
// Finishing a lesson writes several keys: the route (leren_path_v1), the best result (leren_path_rewards_v1), the XP
// ledger and poly_score, the points of the day and today's plan step. They used to be written one by one, and a refused
// write left some of them saved and some not: the lesson stayed open while its XP was paid, or the step was marked done
// for a lesson that was not saved, and points kept only in memory were later absorbed as unkeyed XP. progressTx() keeps
// the stored values of these keys, counts refused writes while the commit runs, and on any refusal puts every stored
// value back (memory follows: score, the session rewards, the route and today's plan are taken from storage again), so
// a reload shows the same as the page. Celebrations, sync pushes and toasts wait until the commit succeeded.
```

## LerenBe 276: another tab wrote the ledger or the best results from an older copy and erased part of 

```js
// LerenBe 276: another tab wrote the ledger or the best results from an older copy and erased part of this tab's (the
// two writes were a few milliseconds apart, in two renderer processes). Both values only grow (record grants and best
// results keep the maximum), so the merge is written back once and the tabs agree. Not after the whole progress was
// replaced in another tab (account switch: progressEpochOk).
```

## ========== BACKUP of learning progress (v3) ==========

```js
// ========== BACKUP of learning progress (v3) ==========
// Progress lives in this browser (localStorage). Clearing the browser cache or an app update never touches it
// (sw.js only replaces its own file caches), but "clear site data" / "delete cookies and site data" does.
// The backup holds every progress key the account sync holds (syncSnapshot: words, points, route, tests, exams,
// streak, skills, minutes, rewards…), as a file and in the clipboard. Restoring merges with what is already here
// (syncMerge): the better value of each result is kept, so an old backup never erases newer progress.
```

## Recorded audio: audio/nl/<hash>.m4a (male, Arnaud) and audio/nl-f/<hash>.m4a (female, Dena), each li

```js
// Recorded audio: audio/nl/<hash>.m4a (male, Arnaud) and audio/nl-f/<hash>.m4a (female, Dena), each listed in its manifest.json
// (made by tools/make-audio-azure.sh). The voice follows the character (Dafna → female) unless chosen in voice settings.
// Falls back to the other recorded voice, then to the device voice, for anything not recorded.
```

## LRN-001: a failed download (offline, server error, broken file) leaves the lesson-word fallback in p

```js
// LRN-001: a failed download (offline, server error, broken file) leaves the lesson-word fallback in place and is retried —
// when the dictionary is opened again after a bounded exponential backoff with jitter (≈5 s, 10 s … max 5 min), at once when
// the browser goes online, or with «Try again». One request at a time; a failed download is never kept as the full dictionary.
```

## TEST-028 · Production services (Firebase Auth, Firestore users/ and subs/, App Check, push reminders

```js
// TEST-028 · Production services (Firebase Auth, Firestore users/ and subs/, App Check, push reminders) only from the
// production site: lerenbe.com and a page that is not marked <meta name="leren-env" content="beta">. The beta snapshot
// keeps that marker, so it never signs in to or writes into the live project — even on a lerenbe.com subdomain and even
// if its CSP is loosened. CSP stays the first wall; this is the second one, in code. tests/firebase-isolation.cjs.
```

## Keeps listening through short pauses: stops ~2.5 s after the last heard word (8 s if nothing was sai

```js
// Keeps listening through short pauses: stops ~2.5 s after the last heard word (8 s if nothing was said yet), 40 s at most,
// or when the mic button is tapped again (gRec.stop()). Browsers end a session on any pause, so it restarts until then.
// Android Chrome repeats words in continuous mode, so there each session is single-shot and simply restarted.
```

## What the old chat did after every answer, unchanged: corrections go to the Dutch mistakes list (alwa

```js
// What the old chat did after every answer, unchanged: corrections go to the Dutch mistakes list (always in the teacher /
// slow style and in the scenarios; in the light conversation style only major ones, as the old «talk» style),
// 5 messages in a conversation = «ai» game (30 XP), 3 questions = «ask» (15 XP), notes every third message.
```

## TEST-024: requests the UI or the one-at-a-time sync queue waits on get a deadline. On a stalled mobi

```js
// TEST-024: requests the UI or the one-at-a-time sync queue waits on get a deadline. On a stalled mobile connection a
// fetch can hang for minutes: the AI chat kept «• • •» and refused new questions, and every later sync queued behind the
// hung one. The abort (also of a stalled body) ends in each caller's existing error path (retry, «check the connection»).
```

## App Check (Firebase, reCAPTCHA Enterprise): proves to Firestore that a request comes from lerenbe.co

```js
// App Check (Firebase, reCAPTCHA Enterprise): proves to Firestore that a request comes from lerenbe.com, so bots cannot
// write through the REST API. Loaded only on lerenbe.com and only when a Firestore request is about to be sent. Best effort:
// if no token comes within 5 s (offline, blocked), the request goes without it, which is fine until Enforce is switched on.
```

## Three-way merge: base = the copy both sides last agreed on, local = this device, cloud = the account

```js
// Three-way merge: base = the copy both sides last agreed on, local = this device, cloud = the account.
// A side that didn't change a value takes the other side's change (deletions included); when both changed it,
// objects merge field by field, lists keep what either side added and drop what either side removed,
// numbers and dates take the larger value, and anything else keeps this device's value. Nothing is summed.
```

## Sync status: "synced" only after the server confirmed this exact copy; "pending" while local changes

```js
// Sync status: "synced" only after the server confirmed this exact copy; "pending" while local changes wait;
// "error" with a reason after a failed attempt (retried automatically: 30 s, 2, 5, then every 10 min, and when back online).
// Compared with sorted keys: the browser may list stored keys in a different order after a write.
// Same content, whatever the order of keys (also inside each stored value).
```
