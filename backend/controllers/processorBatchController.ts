import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// CREATE BATCH + PROCESSING STEPS
export const createBatch = async (req: Request, res: Response) => {
  try {
    const {
      batchCode,
      product,
      quantity,
      unit,
      methods
    } = req.body;

    // Use numeric user ID from JWT middleware
    const userId = (req as any).user?.id;

    if (!userId) {
      return res.status(401).json({ success: false, error: "Unauthorized" });
    }

    if (!batchCode || !product || !quantity || !methods || !methods.length) {
      return res.status(400).json({ success: false, error: "Missing required fields" });
    }

    // Get numeric Processor.id from userId
    const processorRecord = await prisma.processor.findUnique({
      where: { userId },
    });

    if (!processorRecord) {
      return res.status(400).json({ success: false, error: "Processor record not found" });
    }

    const numericProcessorId = processorRecord.id;

    // 1. Create batch as IN_PROGRESS initially
    const batch = await prisma.batch.create({
      data: {
        batchCode,
        speciesName: product,
        totalWeight: quantity,
        unit: unit || "kg",
        status: "IN_PROGRESS",
        createdByUserId: userId,
      },
    });

    // 2. Create processing steps
    const steps = await Promise.all(
      methods.map((step: any) => 
        prisma.processingStep.create({
          data: {
            batchId: batch.id,
            processorId: numericProcessorId, // <-- use numeric ID
            method: step.method,
            notes: step.notes || "",
            startedAt: step.startDate ? new Date(step.startDate) : new Date(),
            finishedAt: step.endDate ? new Date(step.endDate) : null,
            storage: {
              temperature: step.storage?.temperature ? parseFloat(step.storage.temperature.toString()) : null,
              humidity: step.storage?.humidity ? parseFloat(step.storage.humidity.toString()) : null,
              warehouseId: step.storage?.warehouseId || "",
              moistureContent: step.storage?.moistureContent ? parseFloat(step.storage.moistureContent.toString()) : null,
              foreignMaterial: step.storage?.foreignMaterial ? parseFloat(step.storage.foreignMaterial.toString()) : null,
            }
          }
        })
      )
    );

    // 3. Check if all steps are finished
    const allFinished = steps.every(s => s.finishedAt !== null);

    let updatedBatch = batch;
    if (allFinished) {
      updatedBatch = await prisma.batch.update({
        where: { id: batch.id },
        data: { status: "COMPLETED" },
      });
    }

    res.json({ success: true, batch: updatedBatch });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export const getBatchById = async (req: Request, res: Response) => {
  try {
    const batchId = parseInt(req.params.id);

    if (isNaN(batchId)) {
      return res.status(400).json({ success: false, error: "Invalid batch ID" });
    }

    const batch = await prisma.batch.findUnique({
      where: { id: batchId },
      include: { processingSteps: true }, // optional if you want steps
    });

    if (!batch) {
      return res.status(404).json({ success: false, error: "Batch not found" });
    }

    res.json({ success: true, batch });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};


// GET BATCHES FOR A PROCESSOR
export const getBatchesForProcessor = async (req: Request, res: Response) => {
  try {
    const processorId = parseInt(req.params.id);
    
    if (isNaN(processorId)) {
      return res.status(400).json({ success: false, error: "Invalid processor ID" });
    }

    const batches = await prisma.batch.findMany({
      where: { createdByUserId: processorId },
      include: { processingSteps: true },
      orderBy: { createdAt: "desc" },
    });

    res.json({ success: true, batches });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// MARK BATCH AS COMPLETED
export const completeBatch = async (req: Request, res: Response) => {
  try {
    const batchId = parseInt(req.params.id);
    
    if (isNaN(batchId)) {
      return res.status(400).json({ success: false, error: "Invalid batch ID" });
    }

    const batch = await prisma.batch.update({
      where: { id: batchId },
      data: { status: "COMPLETED" },
    });
    
    res.json({ success: true, batch });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// DISPATCH BATCH TO LAB
export const dispatchBatch = async (req: Request, res: Response) => {
  try {
    const batchId = parseInt(req.params.id);
    const { labId } = req.body;

    if (isNaN(batchId)) {
      return res.status(400).json({ success: false, error: "Invalid batch ID" });
    }

    if (!labId) {
      return res.status(400).json({ success: false, error: "Lab ID is required" });
    }

    const labTest = await prisma.labTest.create({
      data: {
        batchId,
        labId: parseInt(labId),
        testType: "Quality Check",
        result: {},
        status: "RECEIVED",
      },
    });

    const updatedBatch = await prisma.batch.update({
      where: { id: batchId },
      data: { status: "READY_FOR_DISPATCH" },
    });

    res.json({ success: true, batch: updatedBatch, labTest });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};