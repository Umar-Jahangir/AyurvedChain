import express from "express";
import { manufacturerSignup, manufacturerLogin } from "../controllers/manufacturerController";
import { authenticateJWT } from "../middleware/auth";

const router = express.Router();

router.post("/signup", manufacturerSignup);
router.post("/login", manufacturerLogin);

router.get("/me", authenticateJWT, async (req, res) => {
  res.json({ user: (req as any).user });
});



export default router