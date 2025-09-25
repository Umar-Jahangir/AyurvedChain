import { Request, Response } from "express";
import { PrismaClient, LabStatus } from "@prisma/client";
import { BatchStatus } from "@prisma/client";

const prisma = new PrismaClient();

// GET all batches assigned to the lab
export const getAssignedBatches = async (req: any, res: Response) => {
  try {
    const labId = req.user?.labId;
    if (!labId) return res.status(403).json({ error: "Lab not found" });

    const labTests = await prisma.labTest.findMany({
      where: { labId },
      include: {
        batch: {
          include: {
            collections: {
              include: {
                farmer: {
                  include: { user: true }
                }
              }
            }
          }
        }
      }
    });

    const batches = labTests.map(test => {
      const supplier =
        test.batch.collections?.[0]?.farmer?.user?.displayName || "N/A";

      const status = test.onChainTxId
        ? "Received"
        : test.result && Object.keys(test.result || {}).length > 0
        ? "Tested"
        : "Arrived for Testing";

      return {
        id: test.batch.batchCode,
        supplier,
        material: test.batch.speciesName,
        quantity: `${test.batch.totalWeight} ${test.batch.unit}`,
        status,
        assignedDate: test.createdAt.toISOString().split("T")[0],
      };
    });
    if (!labId) return res.status(403).json({ error: "Lab not found" });
    res.json({ batches });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch batches" });
  }
};

// GET a single batch assigned to this lab
export const getBatchForLab = async (req: any, res: Response) => {
  try {
    const { batchId } = req.params;
    const labId = req.user?.labId;
    if (!labId) return res.status(403).json({ error: "Lab not found" });

    const labTest = await prisma.labTest.findFirst({
      where: { batch: { batchCode: batchId }, labId },
      include: {
        batch: {
          include: {
            collections: {
              include: {
                farmer: { include: { user: true } }
              }
            }
          }
        },
        lab: true
      }
    });

    if (!labTest) return res.status(404).json({ error: "Batch not found" });

    res.json({ batch: labTest.batch, lab: labTest.lab, labTest });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch batch" });
  }
};


export const submitLabResults = async (req: any, res: Response) => {
  try {
    const { batchId } = req.params;
    const labId = req.user?.labId;
    const results = req.body;

    if (!labId) return res.status(403).json({ error: "Lab not found" });

    let labTest = await prisma.labTest.findFirst({
      where: { batch: { batchCode: batchId }, labId },
      include: { batch: true },
    });

    const status =
      results.testStatus === "Pass"
        ? LabStatus.PASSED
        : results.testStatus === "Fail"
        ? LabStatus.FAILED
        : LabStatus.IN_PROGRESS;

    if (!labTest) {
      labTest = await prisma.labTest.create({
        data: {
          batch: { connect: { batchCode: batchId } },
          lab: { connect: { id: labId } },
          testType: "Standard",
          result: results,
          status,
        },
        include: { batch: true },
      });
    } else {
      labTest = await prisma.labTest.update({
        where: { id: labTest.id },
        data: { result: results, status },
        include: { batch: true },
      });
    }

    await prisma.batch.update({
      where: { batchCode: batchId },
      data: { status: BatchStatus.TESTING }, 
    });

    // 4. Optionally, after sending to blockchain:
    //   labTest.onChainTxId = txId; // update with real blockchain txId
    //   await prisma.batch.update({ where: { batchCode: batchId }, data: { status: "Received" } });

    res.json({ success: true, labTest });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to submit lab results" });
  }
};
