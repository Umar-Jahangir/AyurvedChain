import express from "express";
import { farmerSignup, farmerLogin} from "../controllers/farmerController";
import { authenticateJWT } from "../middleware/authFarmer";

const router = express.Router();

router.post("/signup", farmerSignup);
router.post("/login", farmerLogin);

router.get("/me", authenticateJWT, async (req, res) => {
  res.json({ user: (req as any).user });
});

export default router;