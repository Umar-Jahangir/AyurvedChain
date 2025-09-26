import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { submitTransaction } from "../services/blockchainService";

const prisma = new PrismaClient();

const formatCollection = (c: any) => ({
  id: c.id,
  speciesName: c.speciesName,
  quantity: c.quantity,
  unit: c.unit,
  collectedAt: c.collectedAt,
  status: c.synced ? (c.onChainTxId ? "SYNCED" : "VERIFIED") : "PENDING_SYNC",
  latitude: Number(c.latitude),
  longitude: Number(c.longitude),
  onChainTxId: c.onChainTxId || null,
  batchId: c.batch ? c.batch.id : null,
  batchCode: c.batch ? c.batch.batchCode : null,
});

export const getFarmerCollections = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const farmer = await prisma.farmer.findUnique({ where: { userId } });
    if (!farmer) return res.status(404).json({ message: "Farmer not found" });

    const collections = await prisma.collectionEvent.findMany({
      where: { farmerId: farmer.id },
      orderBy: { collectedAt: "desc" },
      take: 10,
      include: { batch: true },
    });

    const formattedCollections = collections.map(formatCollection);
    res.json(formattedCollections);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const recordHarvest = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const farmer = await prisma.farmer.findUnique({ where: { userId } });
    if (!farmer) return res.status(404).json({ message: "Farmer not found" });

    const { speciesName, quantity, unit, latitude, longitude, altitude } = req.body;

    if (!speciesName || !quantity || !latitude || !longitude) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const collection = await prisma.collectionEvent.create({
      data: {
        farmerId: farmer.id,
        speciesName,
        quantity,
        unit: unit || "kg",
        latitude,
        longitude,
        altitude: altitude || null,
        deviceTimestamp: new Date(),
      },
       include: { batch: true },
    });

    const txResult = await submitTransaction(
      "traceability",
      "RecordHarvest",
      [
        collection.id.toString(),
        farmer.id.toString(),
        speciesName,
        quantity.toString(),
        unit || "kg",
        latitude.toString(),
        longitude.toString(),
        new Date().toISOString()
      ]
    );

    const parsed = JSON.parse(txResult);
    const txId = parsed.txId;

    // Fixed: Include all required fields for Batch creation
    const batch = await prisma.batch.create({
      data: {
        batchCode: `BATCH-${Date.now()}`,
        speciesName: speciesName,        // Required field
        totalWeight: quantity,           // Required field  
        unit: unit || "kg",             // Required field (has default in schema)
        createdByUserId: userId,        // Optional but good to include
        onChainTxId: txId,             // Link to blockchain transaction
      },
    });

    const updatedCollection = await prisma.collectionEvent.update({
      where: { id: collection.id },
      data: { 
        onChainTxId: txId, 
        synced: true, 
        syncedAt: new Date(), 
        batchId: batch.id,
      },
      include: { batch: true }, 
    });

    res.status(201).json({
      message: "Harvest recorded successfully",
      collection: formatCollection(updatedCollection),
      onChainTxId: txId,
      blockchain: parsed
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};