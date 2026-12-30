/*
  Warnings:

  - Added the required column `nameDepartmentId` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "User" ADD COLUMN     "nameDepartmentId" TEXT NOT NULL;

-- CreateIndex
CREATE INDEX "User_nameDepartmentId_idx" ON "User"("nameDepartmentId");
