-- CreateEnum
CREATE TYPE "QuestionType" AS ENUM ('MCQ', 'TYPED', 'ORDER');

-- CreateEnum
CREATE TYPE "QuestionPurpose" AS ENUM ('PRACTICE', 'ASSESSMENT', 'PLACEMENT');

-- CreateEnum
CREATE TYPE "AssessmentKind" AS ENUM ('MODULE', 'PLACEMENT');

-- AlterTable
ALTER TABLE "UserProfile" ADD COLUMN     "estimatedStage" INTEGER;

-- CreateTable
CREATE TABLE "LessonContent" (
    "lessonId" TEXT NOT NULL,
    "blocks" JSONB NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LessonContent_pkey" PRIMARY KEY ("lessonId")
);

-- CreateTable
CREATE TABLE "ModuleAssessment" (
    "id" TEXT NOT NULL,
    "moduleId" TEXT NOT NULL,
    "questionCount" INTEGER NOT NULL DEFAULT 10,
    "status" "ContentStatus" NOT NULL DEFAULT 'PUBLISHED',

    CONSTRAINT "ModuleAssessment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Question" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "type" "QuestionType" NOT NULL,
    "purpose" "QuestionPurpose" NOT NULL,
    "lessonId" TEXT,
    "moduleId" TEXT,
    "level" TEXT,
    "prompt" TEXT NOT NULL,
    "audioText" TEXT,
    "acceptedAnswers" TEXT[],
    "tokens" TEXT[],
    "explanation" TEXT NOT NULL,
    "topic" TEXT NOT NULL,
    "skill" TEXT NOT NULL DEFAULT 'grammar',
    "difficulty" INTEGER NOT NULL DEFAULT 1,
    "status" "ContentStatus" NOT NULL DEFAULT 'PUBLISHED',

    CONSTRAINT "Question_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AnswerOption" (
    "id" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    "text" TEXT NOT NULL,
    "isCorrect" BOOLEAN NOT NULL DEFAULT false,
    "feedback" TEXT,

    CONSTRAINT "AnswerOption_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ExerciseAttempt" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "lessonId" TEXT NOT NULL,
    "questionIds" TEXT[],
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "submittedAt" TIMESTAMP(3),
    "scorePercent" INTEGER,
    "passed" BOOLEAN,
    "results" JSONB,

    CONSTRAINT "ExerciseAttempt_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AssessmentAttempt" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "kind" "AssessmentKind" NOT NULL,
    "moduleId" TEXT,
    "questionIds" TEXT[],
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "submittedAt" TIMESTAMP(3),
    "scorePercent" INTEGER,
    "passed" BOOLEAN,
    "estimatedStage" INTEGER,
    "results" JSONB,

    CONSTRAINT "AssessmentAttempt_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ModuleAssessment_moduleId_key" ON "ModuleAssessment"("moduleId");

-- CreateIndex
CREATE UNIQUE INDEX "Question_key_key" ON "Question"("key");

-- CreateIndex
CREATE INDEX "Question_lessonId_purpose_status_idx" ON "Question"("lessonId", "purpose", "status");

-- CreateIndex
CREATE INDEX "Question_moduleId_purpose_status_idx" ON "Question"("moduleId", "purpose", "status");

-- CreateIndex
CREATE INDEX "Question_purpose_level_status_idx" ON "Question"("purpose", "level", "status");

-- CreateIndex
CREATE UNIQUE INDEX "AnswerOption_questionId_order_key" ON "AnswerOption"("questionId", "order");

-- CreateIndex
CREATE INDEX "ExerciseAttempt_userId_lessonId_idx" ON "ExerciseAttempt"("userId", "lessonId");

-- CreateIndex
CREATE INDEX "AssessmentAttempt_userId_kind_moduleId_idx" ON "AssessmentAttempt"("userId", "kind", "moduleId");

-- AddForeignKey
ALTER TABLE "LessonContent" ADD CONSTRAINT "LessonContent_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ModuleAssessment" ADD CONSTRAINT "ModuleAssessment_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "Module"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Question" ADD CONSTRAINT "Question_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Question" ADD CONSTRAINT "Question_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "Module"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AnswerOption" ADD CONSTRAINT "AnswerOption_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExerciseAttempt" ADD CONSTRAINT "ExerciseAttempt_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExerciseAttempt" ADD CONSTRAINT "ExerciseAttempt_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentAttempt" ADD CONSTRAINT "AssessmentAttempt_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
