-- CreateTable
CREATE TABLE "DictionaryEntry" (
    "id" SERIAL NOT NULL,
    "word" TEXT NOT NULL,
    "norm" TEXT NOT NULL,
    "pos" TEXT NOT NULL,
    "gender" TEXT,
    "ipa" TEXT,
    "senses" JSONB NOT NULL,
    "formOf" TEXT,
    "note" TEXT,
    "glosses" TEXT NOT NULL DEFAULT '',
    "glossesTsv" tsvector,

    CONSTRAINT "DictionaryEntry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "DictionaryEntry_norm_idx" ON "DictionaryEntry"("norm");

-- CreateIndex
CREATE INDEX "DictionaryEntry_formOf_idx" ON "DictionaryEntry"("formOf");
