# Generated practice questions

Each of the 148 lessons with extended content has about 12 extra practice questions (1,638 in all), written by the AI from the lesson's own text and merged into the lesson's practice pool, so retries and the Today's session quiz vary more.

**How they are made** (`scripts/questions-generate.ts`):
1. The model is given the lesson text and asked for 8 multiple-choice, 2 typed and 2 word-order questions, varied in form, using only what the lesson teaches.
2. Structural checks in code: one correct answer, distinct options, word-order tokens that spell the sentence.
3. A second, independent model call answers every multiple-choice and typed question without seeing the key. A question is kept only when that answer matches the key. About 96% of drafts survive.
4. Results are written to `content/questions/generated.json`; `content/questions/index.ts` merges them (skipping any prompt a lesson already has) and `content/validate.ts` checks them like hand-written questions.

**What this does not guarantee.** The questions are machine-written and machine-checked, not reviewed by a French teacher. The two passes can agree on a wrong answer. Have a teacher sample them, and remove or fix any that are wrong in `generated.json` (re-running the script for a lesson regenerates its set).

**Re-running.** `npx tsx scripts/questions-generate.ts` skips finished lessons; pass a lesson slug to redo one (delete its entry first to keep the old set out). The script retries on rate limits and falls back to the lighter model when the main one is busy.
