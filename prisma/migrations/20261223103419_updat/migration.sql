/*
  Warnings:

  - You are about to drop the column `address` on the `technician_profiles` table. All the data in the column will be lost.
  - You are about to drop the column `city` on the `technician_profiles` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "technician_profiles" DROP COLUMN "address",
DROP COLUMN "city",
ADD COLUMN     "location" TEXT;
