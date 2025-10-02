/*
  Warnings:

  - A unique constraint covering the columns `[npi]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "User" ADD COLUMN     "ifu" TEXT,
ADD COLUMN     "nationality" TEXT,
ADD COLUMN     "npi" TEXT,
ADD COLUMN     "profession" TEXT,
ADD COLUMN     "profileCompletionStep" INTEGER NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "Owner" (
    "id" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phoneNumber" TEXT,
    "npi" TEXT NOT NULL,
    "nationality" TEXT,
    "profession" TEXT,
    "ifu" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Owner_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Owner_email_key" ON "Owner"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Owner_npi_key" ON "Owner"("npi");

-- CreateIndex
CREATE INDEX "Owner_email_idx" ON "Owner"("email");

-- CreateIndex
CREATE INDEX "Owner_npi_idx" ON "Owner"("npi");

-- CreateIndex
CREATE UNIQUE INDEX "User_npi_key" ON "User"("npi");
