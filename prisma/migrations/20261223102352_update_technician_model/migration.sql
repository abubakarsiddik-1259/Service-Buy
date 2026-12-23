-- CreateEnum
CREATE TYPE "IsBooked" AS ENUM ('TRUE', 'FALSE');

-- AlterTable
ALTER TABLE "technician_profiles" ADD COLUMN     "address" TEXT,
ADD COLUMN     "city" TEXT,
ADD COLUMN     "phone" TEXT;
