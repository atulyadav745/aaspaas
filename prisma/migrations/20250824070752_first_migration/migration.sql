/*
  Warnings:

  - Made the column `isVerified` on table `Product` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Product" ALTER COLUMN "isVerified" SET NOT NULL;
