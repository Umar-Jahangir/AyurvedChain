import express from "express";
import { processorSignup, processorLogin } from "../controllers/processorController";
import { authenticateJWT } from "../middleware/auth";
import { createBatch, getBatchById, getBatchesForProcessor, completeBatch, dispatchBatch } from "../controllers/processorBatchController";

const router = express.Router();

router.post("/signup", processorSignup);
router.post("/login", processorLogin);

router.get("/me", authenticateJWT, async (req, res) => {
  res.json({ user: (req as any).user });
});

router.post("/batch", authenticateJWT, createBatch);
router.get("/batch/:id", authenticateJWT, getBatchById);
router.get("/:id/batches", authenticateJWT, getBatchesForProcessor);
router.patch("/batch/:id/complete", authenticateJWT, completeBatch);
router.post("/batch/:id/dispatch", authenticateJWT, dispatchBatch);
export default router