-- CreateEnum
CREATE TYPE "public"."Role" AS ENUM ('FARMER', 'PROCESSOR', 'LAB', 'MANUFACTURER', 'REGULATOR', 'AUDITOR', 'COOPERATIVE');

-- CreateEnum
CREATE TYPE "public"."AuthMethod" AS ENUM ('PASSWORD', 'PIN', 'FINGERPRINT');

-- CreateEnum
CREATE TYPE "public"."BatchStatus" AS ENUM ('AWAITING_PROCESSING', 'IN_PROGRESS', 'READY_FOR_DISPATCH', 'DISPATCHED', 'TESTING', 'PASSED', 'FAILED', 'IN_MANUFACTURING', 'COMPLETED', 'RECALLED');

-- CreateEnum
CREATE TYPE "public"."LabStatus" AS ENUM ('RECEIVED', 'IN_PROGRESS', 'PASSED', 'FAILED');

-- CreateEnum
CREATE TYPE "public"."SyncStatus" AS ENUM ('PENDING', 'RETRYING', 'FAILED', 'DONE');

-- CreateTable
CREATE TABLE "public"."User" (
    "id" SERIAL NOT NULL,
    "username" TEXT NOT NULL,
    "displayName" TEXT,
    "email" TEXT,
    "role" "public"."Role" NOT NULL,
    "publicKey" TEXT,
    "keyId" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "authMethod" "public"."AuthMethod" NOT NULL DEFAULT 'PASSWORD',
    "registrationCode" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Farmer" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "language" TEXT,
    "deviceId" TEXT,
    "pinHash" TEXT NOT NULL,
    "fingerprintHash" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Farmer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."CollectionEvent" (
    "id" SERIAL NOT NULL,
    "localId" TEXT,
    "farmerId" INTEGER NOT NULL,
    "speciesName" TEXT NOT NULL,
    "quantity" DOUBLE PRECISION NOT NULL,
    "unit" TEXT NOT NULL DEFAULT 'kg',
    "latitude" DECIMAL(9,6) NOT NULL,
    "longitude" DECIMAL(9,6) NOT NULL,
    "altitude" DOUBLE PRECISION,
    "collectedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deviceTimestamp" TIMESTAMP(3),
    "initialQuality" JSONB,
    "fhirBundle" JSONB,
    "synced" BOOLEAN NOT NULL DEFAULT false,
    "syncedAt" TIMESTAMP(3),
    "onChainTxId" TEXT,
    "batchId" INTEGER,

    CONSTRAINT "CollectionEvent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Batch" (
    "id" SERIAL NOT NULL,
    "batchCode" TEXT NOT NULL,
    "parentBatchId" INTEGER,
    "speciesName" TEXT NOT NULL,
    "totalWeight" DOUBLE PRECISION NOT NULL,
    "unit" TEXT NOT NULL DEFAULT 'kg',
    "status" "public"."BatchStatus" NOT NULL DEFAULT 'AWAITING_PROCESSING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdByUserId" INTEGER,
    "onChainTxId" TEXT,

    CONSTRAINT "Batch_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Processor" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "name" TEXT,

    CONSTRAINT "Processor_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ProcessingStep" (
    "id" SERIAL NOT NULL,
    "batchId" INTEGER NOT NULL,
    "processorId" INTEGER NOT NULL,
    "method" TEXT NOT NULL,
    "params" JSONB,
    "storage" JSONB,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "finishedAt" TIMESTAMP(3),
    "notes" TEXT,
    "fhirBundle" JSONB,
    "onChainTxId" TEXT,

    CONSTRAINT "ProcessingStep_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Lab" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "name" TEXT,

    CONSTRAINT "Lab_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."LabTest" (
    "id" SERIAL NOT NULL,
    "batchId" INTEGER NOT NULL,
    "labId" INTEGER NOT NULL,
    "testType" TEXT NOT NULL,
    "result" JSONB NOT NULL,
    "status" "public"."LabStatus" NOT NULL DEFAULT 'RECEIVED',
    "certificateUrl" TEXT,
    "signedBy" TEXT,
    "signedAt" TIMESTAMP(3),
    "fhirBundle" JSONB,
    "onChainTxId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LabTest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Manufacturer" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "name" TEXT,

    CONSTRAINT "Manufacturer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Product" (
    "id" SERIAL NOT NULL,
    "manufacturerId" INTEGER,
    "name" TEXT NOT NULL,
    "recipeId" TEXT NOT NULL,
    "batchSize" DOUBLE PRECISION NOT NULL,
    "manufacturedAt" TIMESTAMP(3),
    "expiryDate" TIMESTAMP(3),
    "description" TEXT,

    CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ManufacturerBatch" (
    "id" SERIAL NOT NULL,
    "batchId" INTEGER NOT NULL,
    "manufacturerId" INTEGER NOT NULL,
    "productId" INTEGER,
    "qrCodeSerial" TEXT,
    "qrOnChainTxId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ManufacturerBatch_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ProvenanceLog" (
    "id" SERIAL NOT NULL,
    "batchId" INTEGER NOT NULL,
    "collectionEventId" INTEGER NOT NULL,
    "actorUserId" INTEGER,
    "action" TEXT NOT NULL,
    "details" JSONB NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "onChainTxId" TEXT,
    "fhirBundle" JSONB,

    CONSTRAINT "ProvenanceLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Geofence" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "speciesName" TEXT,
    "polygonGeoJson" JSONB NOT NULL,
    "validFrom" TIMESTAMP(3),
    "validTo" TIMESTAMP(3),
    "createdBy" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Geofence_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."SyncQueue" (
    "id" SERIAL NOT NULL,
    "localId" TEXT,
    "payload" JSONB NOT NULL,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "lastAttempt" TIMESTAMP(3),
    "status" "public"."SyncStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SyncQueue_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_username_key" ON "public"."User"("username");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "public"."User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Farmer_userId_key" ON "public"."Farmer"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Batch_batchCode_key" ON "public"."Batch"("batchCode");

-- CreateIndex
CREATE UNIQUE INDEX "Processor_userId_key" ON "public"."Processor"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Lab_userId_key" ON "public"."Lab"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Manufacturer_userId_key" ON "public"."Manufacturer"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "ManufacturerBatch_qrCodeSerial_key" ON "public"."ManufacturerBatch"("qrCodeSerial");

-- CreateIndex
CREATE UNIQUE INDEX "ProvenanceLog_collectionEventId_key" ON "public"."ProvenanceLog"("collectionEventId");

-- AddForeignKey
ALTER TABLE "public"."Farmer" ADD CONSTRAINT "Farmer_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."CollectionEvent" ADD CONSTRAINT "CollectionEvent_farmerId_fkey" FOREIGN KEY ("farmerId") REFERENCES "public"."Farmer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."CollectionEvent" ADD CONSTRAINT "CollectionEvent_batchId_fkey" FOREIGN KEY ("batchId") REFERENCES "public"."Batch"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Batch" ADD CONSTRAINT "Batch_parentBatchId_fkey" FOREIGN KEY ("parentBatchId") REFERENCES "public"."Batch"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Processor" ADD CONSTRAINT "Processor_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ProcessingStep" ADD CONSTRAINT "ProcessingStep_batchId_fkey" FOREIGN KEY ("batchId") REFERENCES "public"."Batch"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ProcessingStep" ADD CONSTRAINT "ProcessingStep_processorId_fkey" FOREIGN KEY ("processorId") REFERENCES "public"."Processor"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Lab" ADD CONSTRAINT "Lab_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."LabTest" ADD CONSTRAINT "LabTest_batchId_fkey" FOREIGN KEY ("batchId") REFERENCES "public"."Batch"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."LabTest" ADD CONSTRAINT "LabTest_labId_fkey" FOREIGN KEY ("labId") REFERENCES "public"."Lab"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Manufacturer" ADD CONSTRAINT "Manufacturer_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Product" ADD CONSTRAINT "Product_manufacturerId_fkey" FOREIGN KEY ("manufacturerId") REFERENCES "public"."Manufacturer"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ManufacturerBatch" ADD CONSTRAINT "ManufacturerBatch_batchId_fkey" FOREIGN KEY ("batchId") REFERENCES "public"."Batch"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ManufacturerBatch" ADD CONSTRAINT "ManufacturerBatch_manufacturerId_fkey" FOREIGN KEY ("manufacturerId") REFERENCES "public"."Manufacturer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ManufacturerBatch" ADD CONSTRAINT "ManufacturerBatch_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ProvenanceLog" ADD CONSTRAINT "ProvenanceLog_batchId_fkey" FOREIGN KEY ("batchId") REFERENCES "public"."Batch"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ProvenanceLog" ADD CONSTRAINT "ProvenanceLog_collectionEventId_fkey" FOREIGN KEY ("collectionEventId") REFERENCES "public"."CollectionEvent"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
