// just so if connecting with blockchain messes up, we have a backup of the original controller code

import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { submitTransaction } from "../services/blockchainService";
import { z } from "zod";

const prisma = new PrismaClient();

const collectionSchema = z.object({
  speciesName: z.string().min(2),
  quantity: z.number().positive(),
  unit: z.string().default("kg"),
  latitude: z.number(),
  longitude: z.number(),
  altitude: z.number().optional(),
});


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
    });

    const txId = await submitTransaction(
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

    await prisma.collectionEvent.update({
      where: { id: collection.id },
      data: { onChainTxId: txId, synced: true, syncedAt: new Date() },
    });

    res.status(201).json({
      message: "Harvest recorded successfully",
      collection: { ...formatCollection(collection), onChainTxId: txId },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};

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

await prisma.collectionEvent.update({
  where: { id: collection.id },
  data: { onChainTxId: txId, synced: true, syncedAt: new Date() },
});

res.status(201).json({
  message: "Harvest recorded successfully",
  collection: { ...formatCollection(collection), onChainTxId: txId },
  blockchain: parsed
});

