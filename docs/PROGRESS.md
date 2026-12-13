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

## Next: Phase 3 — Grammar and vocabulary
Grammar library with conjugation tables, vocabulary database, flashcards, SM-2 spaced repetition, search.
