# French School — Architecture & Plan

## 1. Product understanding
A structured French school for English speakers, A1 → B2, whose end goal is NCLC 7+ in all four TCF Canada skills. Four pillars:
1. **Curriculum engine** — stages → modules → lessons with prerequisites, mastery gates, placement.
2. **Skill labs** — listening, reading, speaking, writing, each with its own environment and TCF-style task formats.
3. **Retention** — grammar library, vocabulary with SM-2 spaced repetition.
4. **Exam centre + analytics** — TCF Canada mock exams, official-table NCLC mapping, weakness detection, planner.

Honesty rules (product requirements, not nice-to-haves):
- Platform estimates are labelled *estimates*; official TCF scores are never simulated as real.
- NCLC conversion uses a **versioned data table with a source URL and verified-on date**; the UI shows that metadata.
- AI scores are labelled "AI estimate"; speech-to-text is never presented as a pronunciation measurement.
- No copy claims that finishing a level guarantees NCLC 7.

## 2. Verified exam facts (France Éducation international, checked 2026-12-11)
| Test | Format | Time |
|---|---|---|
| Compréhension orale | 39 MCQ, 4 options, each recording played once | 35 min |
| Compréhension écrite | 39 MCQ, 4 options | 60 min |
| Expression écrite | 3 tasks; each task must meet its word count or the copy may be rated "A1 not reached" | 60 min |
| Expression orale | 3 tasks, face-to-face | 12 min (2 min prep) |

**Not yet verified (must be confirmed against the official brochure before shipping):** exact per-task word ranges for Expression écrite, and per-task timing split for Expression orale. They are stored as data (`exam_format` seed) with `verified: false` until confirmed.

NCLC 7 minima currently believed (IRCC chart; to be re-verified against canada.ca before release): listening 458, reading 453, speaking 10, writing 10. Stored in `NclcConversion` with `sourceUrl` + `verifiedOn`.

## 3. Stack
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind 4 · PostgreSQL 17 · Prisma 7 (driver adapter `pg`) · Zod validation · bcryptjs · DB-backed sessions (opaque token, only SHA-256 hash stored, httpOnly cookie) · Vitest (unit/integration) · Playwright (e2e, later phase).

External services (all server-side, keys in env, behind interfaces so providers are swappable):
- **LLM gateway**: OpenRouter, configurable model per task (tutor, writing marking, speaking marking). Structured JSON output validated with Zod.
- **TTS**: Google Cloud Text-to-Speech (fr-CA Neural2 voice), generated once by `scripts/generate-audio.ts` and stored in the `AudioClip` table (MP3), served by `/api/audio/[key]` with Range support (iOS needs it). Needs `GOOGLE_TTS_API_KEY`. Browser TTS stays as the fallback when a clip is missing. (Gemini TTS was tried first: the free tier allows only ~10 requests/day/model.)
- **STT**: Whisper-class API (OpenAI / Deepgram) for transcripts.
- **Pronunciation**: Azure Speech Pronunciation Assessment (the only measured pronunciation signal; everything else is labelled AI estimate).
- **Object storage**: S3-compatible (R2/S3) for audio; local disk in dev.

## 4. Layering (strict)
```
src/app/**            routes + route handlers (validate input, call a service, shape response)
src/components/**     presentation only
src/hooks/**          client orchestration
src/services/**       business logic (no Prisma imports, no HTTP)
src/repositories/**   Prisma access only
src/lib/**            infrastructure: db client, env, auth primitives, AI/STT/TTS clients
src/domain/**         pure types + pure functions (SM-2, scoring, NCLC mapping) — unit-tested
prisma/               schema, migrations, seed
content/              authored curriculum source (JSON/MD) imported by seed + admin CMS
```
Files target < 200 lines.

## 5. Data model
Phase 1 implements the identity/curriculum/progress core; later phases add tables through migrations.

| Phase | Models |
|---|---|
| 1 | User, Session, UserProfile, UserSettings, LearningGoal, CurriculumStage, Module, Lesson, LessonProgress, StudySession |
| 2 | LessonContent, Exercise, Question, AnswerOption, ExerciseAttempt, ModuleAssessment, AssessmentAttempt |
| 3 | GrammarTopic, VocabularyItem, VocabularyProgress |
| 4 | ListeningAsset, ReadingPassage |
| 5 | SpeakingSession, SpeakingTranscript, WritingSubmission, WritingFeedback |
| 6 | MockExam, MockExamSection, MockExamAttempt, NclcConversion |
| 7 | SkillPerformance, StudyPlan, Achievement |
| 8 | ContentRevision (AI-draft review/publish workflow), AuditLog |

Rules: every user-owned table has `userId` + index; every query in repositories takes `userId`; content tables have `status` (DRAFT | REVIEW | PUBLISHED) so AI-generated material cannot reach students unreviewed; scores and progress are computed server-side from stored attempts, never accepted from the client.

## 6. Phases
1. **Foundation** — repo, design system, DB, auth, shell/nav, dashboard (real data), tests.
2. Curriculum engine — stages/modules/lessons, prerequisites, exercise engine, assessments, placement.
3. Grammar + vocabulary — library, conjugation tables, SM-2.
4. Listening + reading.
5. Speaking + writing (AI).
6. TCF exam centre + NCLC.
7. Planner + analytics + recommendations.
8. Admin CMS, security audit, e2e, a11y, deploy.

## 7. Main risks
- **Content volume/quality** is the real product. A1→B2 is hundreds of lessons; AI drafts need human review (workflow in Phase 8, schema `status` from day one). Plan: author A1.1 fully first as the quality bar.
- **Pronunciation assessment** needs a paid provider; without it the app must say so.
- **AI cost/abuse**: per-user rate limits and token budgets on every AI route.
- **Audio authenticity** (accents, natural speed): pre-generate and cache; record human audio for key exam-style items.
- **Exam fidelity**: real TCF items are copyrighted; mock items must be original, written to the official format.
- **Scoring**: TCF 0–699 scores come from calibrated item response models, so our mock scores are *estimates*; we'll map raw % → estimated range and label it.
