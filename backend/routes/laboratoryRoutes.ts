import express from "express";
import { laboratorySignup, laboratoryLogin, getLabs } from "../controllers/laboratoryController";
import { authenticateJWT } from "../middleware/auth";
import { getAssignedBatches, getBatchForLab, submitLabResults } from "../controllers/laboratoryBatchController";

const router = express.Router();

router.post("/signup", laboratorySignup);
router.post("/login", laboratoryLogin);

router.get("/me", authenticateJWT, async (req, res) => {
  res.json({ user: (req as any).user });
});

router.get("/labs", authenticateJWT, getLabs);
router.get("/batches", authenticateJWT, getAssignedBatches);
router.get("/batch/:batchId", authenticateJWT, getBatchForLab);
router.post("/batch/:batchId/results", authenticateJWT, submitLabResults);

export default router