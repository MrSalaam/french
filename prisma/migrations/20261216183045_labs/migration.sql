-- AlterEnum
ALTER TYPE "AssessmentKind" ADD VALUE 'LAB';

-- AlterEnum
ALTER TYPE "QuestionPurpose" ADD VALUE 'LAB';

-- AlterTable
ALTER TABLE "AssessmentAttempt" ADD COLUMN     "skill" TEXT;

-- CreateIndex
CREATE INDEX "AssessmentAttempt_userId_kind_skill_idx" ON "AssessmentAttempt"("userId", "kind", "skill");
