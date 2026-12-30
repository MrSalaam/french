# Build progress

## Phase 1 — Foundation ✅
Auth (DB-backed sessions), design system, shell/navigation, dashboard, curriculum map, settings, 26 tests.

## Phase 2 — Curriculum engine ✅ (A1.1 and A1.2 content authored)
**Delivered**
- Lesson player (`/learn/[slug]`) rendering validated content blocks (text, phrase tables with audio, dialogues, tips, common mistakes).
- Exercise engine: MCQ, typed answer (accent-strict, with accent keypad), word-order. One question at a time, graded **on the server**.
- Progression rules: sequential unlocking at the student's mastery threshold; module assessments are gates for the next module; best score never regresses.
- Module assessments (4) and a 24-question placement test (A1–B2) with a conservative stage estimate that never lowers progress and never exceeds stages that have lessons.
- Cumulative stage review lesson drawing from every lesson in the stage.
- **Stage exams:** mixed exam drawn evenly from every module; pass needs the mastery threshold overall AND 50% in each module; shows which modules to revisit; gates the next stage.
- Question selection prefers items not seen in recent attempts.
- Content: all 153 lessons of stages A1.1, A1.2, A2.1, A2.2 and B1 (32 modules, 2,401 questions) — extended after a research-based gap analysis against CEFR-derived reference tables (see `CURRICULUM_BLUEPRINT.md`), validated at seed time (`content/validate.ts`). A module is either fully authored (all lessons + an assessment) or not started.
- Anti-cheat: answers/explanations never sent before submission; attempts are owner-scoped, single-use; study time measured from server timestamps (capped); score never accepted from the client.
- 78 automated tests (domain, integration against Postgres, a check that every one of the 901 questions is answerable correctly (1,967), an end-to-end A1.2 module flow, and stage-exam gating including the weak-section rule).

**Known limits**
- Only Stage B2 is still an outline (modules show "in preparation"). **Rule: keep authored content at least one stage ahead of any student.** Next to write: B2 (the stage that targets NCLC 7). Content is authored in `content/` and seeded; the admin CMS is Phase 8.
- Audio is browser text-to-speech (fallback). Stored generated audio arrives in Phase 4.
- The speaking lesson (`a11-introduce`) is practised through sentence-building; recorded speaking feedback is Phase 5.
- Placement does not test speaking or writing yet.
- A1.1 content was written by the platform author and needs review by a fluent French speaker/teacher before real students rely on it.
- Not yet verified: visual layout on real phones/tablets (no browser automation in this environment).

## Gap-closing against a reference grammar ✅ (A1–B1 done)
See `BOOK_GAP_MAP.md`. Added four modules (18 lessons): **A1.2 Nouns, numbers and -re verbs** (gender endings, plurals and nouns for people, numbers above 100, ordinals/fractions/percentages, regular -re verbs); **A2.1 Asking and answering questions**; **A2.1 Useful verb structures** (venir de / en train de, causative faire, reciprocal and idiomatic pronominals, croire/connaître/vivre/suivre/recevoir, exclamations); **A2.2 Prepositions**. Also closed: tag questions, animal-name gender pairs and the -eindre/-aindre/-oindre verbs. Remaining from the map: only the B2 column (past infinitive, futur antérieur, etc.).

## Phase 3 — Vocabulary and grammar ✅
- **Vocabulary bank:** 879 cards seeded from every phrase table in the lessons (`content/vocabulary.ts`), in curriculum order. Cards only unlock with the lesson that teaches them.
- **Flashcards with spaced repetition:** four-button SM-2 variant (`src/domain/srs.ts`, unit-tested). The server computes every schedule from stored state; the client only says which button was pressed. New cards per day follow the student's *new words per day* setting. Forgotten cards return within 10 minutes. Keyboard: Space to reveal, 1-4 to grade. Each card plays its recording.
- **Word bank:** searchable list of unlocked words with a New / Learning / Learned status.
- **Grammar library:** `/grammar` lists every grammar lesson's notes (readable at any time, practice stays gated), searchable by English or French term, accents ignored (`subjonctif` finds the subjunctive lessons).
- Learning area is separate from the dashboard (own layout and top bar); see `src/app/(learn)`.
- Audio: stored Piper recordings (see `AUDIO.md`).
- 97 automated tests.

**Known limits**
- Cards are recognition only (French to English). Typed recall and English-to-French are not built.
- The vocabulary comes from phrase tables only, not from the plain tables (verb forms, endings).
- There is no conjugation tool yet; conjugation tables live inside lesson notes.

## Phase 4 — Listening and reading labs ✅ (first version)
- **TCF-style practice sets** at `/listening` and `/reading`: 10 multiple-choice questions (four options, French prompts), rising difficulty (2 × A1, 3 × A2, 3 × B1, 2 × B2). 84 original items per skill (21 per level), written for this course and themed on everyday life in Canada: work, housing, health, public services, immigration, Québec (real TCF items are copyrighted).
- **Exam conditions:** each recording plays once, a countdown scaled from the official timing (listening 35 min, reading 60 min for 39 questions), no going back, auto-submit when time runs out. **Practice mode:** replay and go back, no timer. Exam conditions are enforced in the browser, so they rely on the student's honesty.
- **Graded on the server** by the existing exercise engine (answers never sent before submission). Result: score, an **estimated working level** (highest level with at least 60% right, every lower level secure too; deliberately conservative), a per-level tally, a review with explanations and the transcript. Always labelled a platform estimate, not a TCF/CEFR/NCLC result.
- Question selection prefers items the student has not seen in their last three sets. Finished sets are listed on the start screen.
- Recordings: the 28 listening texts are recorded with the same Piper pipeline (`AUDIO.md`).
- `/practice` hub gathers Listening, Reading, Vocabulary and Grammar.

**Known limits**
- Banks of 21 items per level per skill: sets stay fresh for several attempts but will eventually repeat. More items remain the main way to improve this.
- One voice for every recording, European French; no dialogues between two speakers, no background noise or varied accents like the real test.
- 10 questions give a coarse estimate. Full 39-question mock papers and NCLC mapping come with the exam centre (Phase 6).
- The 60% rule and the ladder are our own design, not the official TCF scoring.

## Practice additions ✅
- **Grammar drills:** every grammar topic has a "Practise this topic" round (8 questions from the topic's own pool, with explanations). It works for any topic whether or not the course has reached it, counts as study time, and never changes course progress (`AssessmentKind.DRILL`, `drill.service.ts`).
- **Conjugation trainer** (`/conjugation`): 62 verbs in eight tenses and moods (présent, impératif, passé composé, imparfait, futur simple, conditionnel présent, subjonctif présent, passé simple). Covers regular and irregular verbs, **reflexive verbs** (se lever, s’appeler… with me/te/se elision, être and agreement in the passé composé, lève-toi in the imperative) and **verbs with spelling changes** (acheter, appeler, jeter, préférer, envoyer…). The imperative is asked for tu / nous / vous only and pouvoir has none; the passé simple is a recognition tense, asked in the third person. Practice mode (10 prompts, accent keys) plus a full lookup table. Forms are generated from each verb's present forms plus its real irregularities (`domain/verbs.ts`, `domain/conjugation.ts`) and tested against known forms. Checked in the browser: there is no score to protect.
- **Flashcards** (`/cards`): timed cards (5, 10 or 20 seconds), French to English, English to French or mixed; decks of 20, 50, 100 or every available word, from your unlocked lessons or the Life in Canada list. Self-rated ("I knew it" / "Still learning"); nothing is saved between rounds yet.
- **Extended lessons** (`content/deep/`): the short core lessons stay as quick review, and each lesson can carry an extended explanation (usage, rules with exceptions, tables, dialogues, common mistakes, extra phrases) shown after the core. Done so far: all of A1.1 except the module review (the four sounds lessons, greetings, pronouns, être, nationalities, introductions, numbers, days and months, time, gender, articles, avoir and family). A1.2 in progress: food and ordering, shopping, directions, daily routines, describing and everyday functions (all of A1.2 except the module review, all of A2.1, A2.2 and B1 except the five module reviews: 148 lessons). The five review lessons keep their short recap; extra phrases also become flashcards and vocabulary (now 2,556 cards).
- **Life in Canada** (`/canada`): a searchable reference of 200+ words and phrases in ten situations (immigration, government papers, work, housing, money and tax, health, transport, school, daily life, Québec culture), each with audio and notes on Québec usage. Reference only, not in the spaced-repetition deck. Written by me, not reviewed by a French teacher; programme names (Entrée express, CSQ and so on) change, so students are told to check official sites.
- **Dictation** (`/dictation`): eight phrases a round, drawn from the lessons you have unlocked (so you only transcribe French you have met). Listen as often as you like, type it, get accent-aware feedback and the meaning. Uses the stored recordings. Checked in the browser.
- **Sounds** (`/sounds`): a guide to six sound contrasts English speakers struggle with (u/ou, é/è, nasal vowels, s/z, ch/j, r/l), with how-to-make-it tips, playable word sets, and a listening quiz (hear a word, pick which one it was). Each word set was checked with the speech engine's own phonemiser to confirm the words really differ in the target sound (`content/sounds.ts`); recordings are synthetic, so a pair that sounds wrong should be reported.
- **Bigger lab banks:** 84 items per skill (see Phase 4).

**Known limits:** the negative imperative and compound tenses other than the passé composé (plus-que-parfait, futur antérieur, conditionnel passé) are not covered; reflexive verbs with an indirect pronoun (se parler, se téléphoner) are left out because their participle does not agree. The conjugation data has been checked by tests I wrote against forms I know, not by a French teacher.

## Next: Phase 5 — Speaking and writing
Recorded speaking tasks with transcription and AI feedback; the three TCF Canada writing tasks with word counts and AI marking, always labelled as estimates.

## Practice rewards (added after the redesign)

- **Today's session** (`/session`): one button builds a 5 to 10 minute run of word cards (due and new, graded into the spaced-repetition schedule), quiz questions from unlocked lessons, listen-and-choose words (including words the student has been missing) and dictation phrases, interleaved. A combo adds bonus points, and there is a finish screen with confetti.
- **XP and levels** (`src/domain/xp.ts`, `xp.service.ts`): points for every answer (a wrong answer still earns 1), levels at 100, 300, 600 XP and so on, a daily cap on practice XP so a script cannot inflate the score, and XP for finishing lessons and exams. Stored as `XpEvent` rows.
- **Daily quests** (`src/domain/quests.ts`): three a day, rotating with the date, with a bonus paid once when each is done.
- **Streak with a freeze**: one missed day a month between two study days is forgiven. Practice answers now count as study time, so the streak and the daily goal reflect all practice, not only lessons.
- **Word memory** (`WordMark`): every flashcard, review and listening answer records whether the student knew the word. "My weak words" is a flashcard deck, the home page shows words known and words to practise, and the dictionary has "Add to my words".
- **Game feel**: short Web Audio sounds (can be switched off), floating "+XP" pops, a combo badge, level-up and finish celebrations.

- **Games** (Practice): **Match** (`/match`, pair French and English words in rounds against the clock), **Sentence builder** (`/build`, tap the words of a French sentence in order, from the course's word-order exercises) and the **Daily challenge** (`/daily`, the same five easy questions for every student each day, one try, with a shareable result). All award XP and feed word memory; the daily result is stored as a `daily` XP event.

Not built yet: reminders by email or push (needs an email provider and a scheduled job), boss rounds at the end of modules, and any leaderboards.

## Writing and speaking with AI feedback

- **Writing** (`/writing`) and **Speaking** (`/speaking`): ten writing tasks and eight speaking tasks at A2, B1 and B2 (`content/practice-prompts.ts`, original wording in the style of the TCF Canada tasks). The student writes or records; the server asks Gemini for structured feedback (level estimate, four scores out of 5, up to eight corrections with reasons, a corrected version or the transcript, and next steps), validates the reply against a schema (`src/domain/feedback.ts`) and retries once if it is malformed.
- **Honesty built in:** every result says the level is an AI estimate and not a TCF or NCLC score. The student's text or speech is passed as data with an instruction to ignore any instructions inside it.
- **Cost control:** 10 feedback requests per student per day (`DAILY_FEEDBACK_LIMIT`), text capped at 500 words, recordings at 90 seconds. Recordings are converted in the browser to a small 16 kHz WAV, sent, and not stored; only the transcript and feedback are kept (`WritingSubmission`, `SpeakingSubmission`).
- **Availability:** `gemini-flash-latest` is often overloaded on the free tier, so `src/lib/ai/gemini.ts` times out after 20 seconds and falls back to `gemini-flash-lite-latest`, which answers in a few seconds. A request that cannot be answered returns "not available right now" and does not use up the student's allowance.

## TCF mock exams

- **Mock exams** (`/mock`): full-length listening and reading papers with the real format and clock: 39 questions (8 A1, 10 A2, 11 B1, 10 B2, easiest first), 35 minutes for listening and 60 for reading, each recording played once, no going back, handed in automatically when time runs out, with a warning before the page is closed. Built from the existing 84-question banks per skill, preferring questions the student has not seen in their last three attempts.
- **Results:** a rough level estimate (the highest level where at least 60% was right, with every lower level secure too) and a per-level breakdown, shown after each paper and in a history on the mock page. It is labelled as not a TCF score, a CEFR certificate or an NCLC level. Finishing a mock earns 150 XP.
- **Code:** attempts use the new `MOCK` assessment kind; `labService.start(user, skill, true)` builds the paper, `assessmentService.submit` grades it with the same code as the labs, `LabRunner` runs it with `mock` set.
- **Limit:** the banks only go up to B2, with 21 questions per level per skill, so repeated mocks overlap after a few attempts. More questions per level would keep repeat mocks fresh.
