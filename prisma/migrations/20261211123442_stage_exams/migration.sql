-- AlterEnum
ALTER TYPE "AssessmentKind" ADD VALUE 'STAGE';

-- AlterTable
ALTER TABLE "AssessmentAttempt" ADD COLUMN     "stageId" TEXT;

-- CreateIndex
CREATE INDEX "AssessmentAttempt_userId_kind_stageId_idx" ON "AssessmentAttempt"("userId", "kind", "stageId");
