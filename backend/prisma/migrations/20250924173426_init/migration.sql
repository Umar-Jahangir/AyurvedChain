/*
  Warnings:

  - Made the column `registrationCode` on table `User` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "public"."User" ALTER COLUMN "registrationCode" SET NOT NULL;
