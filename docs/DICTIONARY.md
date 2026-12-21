# Dictionary

A French–English dictionary built into the app: a search page (`/dictionary`) and tap-a-word in lessons.

**Data.** The English Wiktionary's French entries, as prepared by kaikki.org, licensed CC BY-SA 4.0. The licence requires attribution (shown on the dictionary page) and that the dictionary data stays under the same licence. Wiktionary is volunteer-written, so the page tells students to check important words in a second source.

**What is stored.** About 85,000 headwords (nouns, verbs, adjectives, adverbs and so on, with obsolete and archaic senses removed, up to six senses each, one translated example per sense) and about 300,000 inflected forms such as "mangeons" or "yeux", each pointing at its headword. Table `DictionaryEntry`. English-to-French search uses a generated, indexed full-text column over the glosses.

**Build and load**
1. Download `https://kaikki.org/dictionary/French/kaikki.org-dictionary-French.jsonl` (about 590 MB, not committed).
2. `npx tsx scripts/dictionary-build.ts fr.jsonl dictionary.jsonl` (about a minute; writes about 63 MB).
3. `DATABASE_URL=... npx tsx scripts/dictionary-import.ts dictionary.jsonl` (truncates and reloads the table; use the pooled connection string).

**Code.** `src/domain/dictionary.ts` (accent-folding, word splitting), `src/repositories/dictionary.repo.ts`, `src/services/dictionary.service.ts`, routes under `src/app/api/dictionary/`, `DictionarySearch.tsx` (page), `WordLookup.tsx` (`<Words>` makes French text tappable inside a `<WordLookup>` area; used by `LessonBlocks`).

**Limits.** No frequency ranking, so common words are not ranked above rare ones among prefix matches. Audio for a looked-up word uses the stored recording if the word is in the course, otherwise the browser's voice. Some Wiktionary entries have unusual senses.

**Migrations note.** `DictionaryEntry.glossesTsv` is a generated column with a GIN index added by hand in the second dictionary migration. Prisma does not model that, so `prisma migrate dev` will try to drop the index and reset the column default in the next migration it generates. Delete those two statements from any new migration before applying it.
