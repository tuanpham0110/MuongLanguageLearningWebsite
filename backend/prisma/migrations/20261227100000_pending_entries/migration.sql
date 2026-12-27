-- Entries that still need checking by a native speaker: searchable with a warning, never taught or tested
ALTER TABLE "Vocabulary" ADD COLUMN "pending" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Sentence" ADD COLUMN "pending" BOOLEAN NOT NULL DEFAULT false;
