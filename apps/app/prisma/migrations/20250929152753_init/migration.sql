/*
  Warnings:

  - You are about to drop the column `statsPerDistrict` on the `DashboardStats` table. All the data in the column will be lost.
  - You are about to drop the column `statsPerPropertyType` on the `DashboardStats` table. All the data in the column will be lost.
  - You are about to drop the column `totalOwners` on the `DashboardStats` table. All the data in the column will be lost.
  - You are about to drop the column `totalPaidAmount` on the `DashboardStats` table. All the data in the column will be lost.
  - You are about to drop the column `totalParcels` on the `DashboardStats` table. All the data in the column will be lost.
  - You are about to drop the column `totalPayments` on the `DashboardStats` table. All the data in the column will be lost.
  - You are about to drop the column `totalPendingAmount` on the `DashboardStats` table. All the data in the column will be lost.
  - You are about to drop the column `totalTaxAmount` on the `DashboardStats` table. All the data in the column will be lost.
  - You are about to drop the column `address` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `city` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `npi` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `postalCode` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `profileCompletionStep` on the `User` table. All the data in the column will be lost.
  - You are about to drop the `Notification` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Owner` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Parcel` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Payment` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Property` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TaxCalculation` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TaxConfig` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "AkadjaStatus" AS ENUM ('NOUVEAU', 'ANCIEN', 'ACTIF', 'INACTIF', 'MAINTENANCE');

-- CreateEnum
CREATE TYPE "AkadjaType" AS ENUM ('SIMPLE', 'COMPLEXE', 'TEMPORAIRE', 'PERMANENT');

-- CreateEnum
CREATE TYPE "LakeZone" AS ENUM ('NORD', 'SUD', 'EST', 'OUEST', 'CENTRE', 'LITTORAL');

-- DropForeignKey
ALTER TABLE "Notification" DROP CONSTRAINT "Notification_userId_fkey";

-- DropForeignKey
ALTER TABLE "Owner" DROP CONSTRAINT "Owner_userId_fkey";

-- DropForeignKey
ALTER TABLE "Parcel" DROP CONSTRAINT "Parcel_ownerId_fkey";

-- DropForeignKey
ALTER TABLE "Payment" DROP CONSTRAINT "Payment_propertyId_fkey";

-- DropForeignKey
ALTER TABLE "Payment" DROP CONSTRAINT "Payment_taxCalculationId_fkey";

-- DropForeignKey
ALTER TABLE "Payment" DROP CONSTRAINT "Payment_userId_fkey";

-- DropForeignKey
ALTER TABLE "Property" DROP CONSTRAINT "Property_parcelId_fkey";

-- DropForeignKey
ALTER TABLE "Property" DROP CONSTRAINT "Property_userId_fkey";

-- DropForeignKey
ALTER TABLE "TaxCalculation" DROP CONSTRAINT "TaxCalculation_propertyId_fkey";

-- DropForeignKey
ALTER TABLE "TaxCalculation" DROP CONSTRAINT "TaxCalculation_userId_fkey";

-- DropIndex
DROP INDEX "User_npi_key";

-- AlterTable
ALTER TABLE "DashboardStats" DROP COLUMN "statsPerDistrict",
DROP COLUMN "statsPerPropertyType",
DROP COLUMN "totalOwners",
DROP COLUMN "totalPaidAmount",
DROP COLUMN "totalParcels",
DROP COLUMN "totalPayments",
DROP COLUMN "totalPendingAmount",
DROP COLUMN "totalTaxAmount",
ADD COLUMN     "statsPerStatus" JSONB,
ADD COLUMN     "statsPerType" JSONB,
ADD COLUMN     "statsPerZone" JSONB,
ADD COLUMN     "totalActiveAkadja" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "totalAkadja" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "User" DROP COLUMN "address",
DROP COLUMN "city",
DROP COLUMN "npi",
DROP COLUMN "postalCode",
DROP COLUMN "profileCompletionStep";

-- DropTable
DROP TABLE "Notification";

-- DropTable
DROP TABLE "Owner";

-- DropTable
DROP TABLE "Parcel";

-- DropTable
DROP TABLE "Payment";

-- DropTable
DROP TABLE "Property";

-- DropTable
DROP TABLE "TaxCalculation";

-- DropTable
DROP TABLE "TaxConfig";

-- DropEnum
DROP TYPE "District";

-- DropEnum
DROP TYPE "Gender";

-- DropEnum
DROP TYPE "LegalStatus";

-- DropEnum
DROP TYPE "NotificationType";

-- DropEnum
DROP TYPE "ParcelUsage";

-- DropEnum
DROP TYPE "PaymentMethod";

-- DropEnum
DROP TYPE "PaymentStatus";

-- DropEnum
DROP TYPE "PropertyType";

-- DropEnum
DROP TYPE "PropertyUsage";

-- CreateTable
CREATE TABLE "Akadja" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "zone" "LakeZone" NOT NULL,
    "locationDetails" TEXT,
    "type" "AkadjaType" NOT NULL,
    "status" "AkadjaStatus" NOT NULL,
    "size" DOUBLE PRECISION,
    "depth" DOUBLE PRECISION,
    "capacity" INTEGER,
    "ownerName" TEXT,
    "ownerContact" TEXT,
    "installationDate" TIMESTAMP(3),
    "lastMaintenance" TIMESTAMP(3),
    "nextMaintenance" TIMESTAMP(3),
    "createdById" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "isPublic" BOOLEAN NOT NULL DEFAULT true,
    "notes" TEXT,
    "images" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Akadja_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Akadja_zone_idx" ON "Akadja"("zone");

-- CreateIndex
CREATE INDEX "Akadja_status_idx" ON "Akadja"("status");

-- CreateIndex
CREATE INDEX "Akadja_type_idx" ON "Akadja"("type");

-- CreateIndex
CREATE INDEX "Akadja_isActive_idx" ON "Akadja"("isActive");

-- CreateIndex
CREATE INDEX "Akadja_isPublic_idx" ON "Akadja"("isPublic");

-- AddForeignKey
ALTER TABLE "Akadja" ADD CONSTRAINT "Akadja_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
