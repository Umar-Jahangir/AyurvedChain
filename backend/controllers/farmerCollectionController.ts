import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Helper to convert Decimal to number
const formatCollection = (c: any) => ({
  id: c.id,
  speciesName: c.speciesName,
  quantity: c.quantity,
  unit: c.unit,
  collectedAt: c.collectedAt,
  status: c.synced ? (c.onChainTxId ? "SYNCED" : "VERIFIED") : "PENDING_SYNC", // example status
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

    // Convert Decimal fields and add status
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

    // Return formatted collection
    res.status(201).json({
      message: "Harvest recorded successfully",
      collection: formatCollection(collection),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};