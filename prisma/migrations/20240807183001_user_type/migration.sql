-- CreateEnum
CREATE TYPE "UserType" AS ENUM ('UNVERIFIED', 'ADMIN');

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "userType" "UserType" NOT NULL DEFAULT 'UNVERIFIED';
