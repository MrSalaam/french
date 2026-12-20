-- Searching from English to French: a generated, indexed full-text column over the glosses.
ALTER TABLE "DictionaryEntry" DROP COLUMN "glossesTsv";
ALTER TABLE "DictionaryEntry" ADD COLUMN "glossesTsv" tsvector GENERATED ALWAYS AS (to_tsvector('english', "glosses")) STORED;
CREATE INDEX "DictionaryEntry_glossesTsv_idx" ON "DictionaryEntry" USING GIN ("glossesTsv");
