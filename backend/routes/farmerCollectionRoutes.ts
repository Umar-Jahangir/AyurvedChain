import express from "express";
import { authenticateJWT } from "../middleware/authFarmer";
import { getFarmerCollections, recordHarvest } from "../controllers/farmerCollectionController";

const router = express.Router();

router.get("/", authenticateJWT, getFarmerCollections);
router.post("/", authenticateJWT, recordHarvest);

export default router;
