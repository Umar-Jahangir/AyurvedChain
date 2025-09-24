import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const prisma = new PrismaClient();
const validCodes = ["FARMER2025", "AGRI123", "HERB999"];
const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey"; 
const JWT_EXPIRES_IN = "7d"; 

export const farmerSignup = async (req: Request, res: Response) => {
  try {
    const { username, displayName, email, pin, registrationCode, language, deviceId } = req.body;

    if (!username || !displayName || !pin || !registrationCode) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    if (!validCodes.includes(registrationCode)) {
      return res.status(403).json({ message: "Invalid registration code" });
    }

    const existingUser = await prisma.user.findUnique({ where: { username } });
    if (existingUser) return res.status(409).json({ message: "Username already exists" });

    const hashedPin = await bcrypt.hash(pin, 10);

    const user = await prisma.user.create({
      data: {
        username,
        displayName,
        email: email || null,
        role: "FARMER",
        authMethod: "PIN",
        registrationCode,
      },
    });

    await prisma.farmer.create({
      data: {
        userId: user.id,
        language,
        deviceId,
        pinHash: hashedPin,
      },
    });

    return res.status(201).json({ message: "Farmer registered successfully", userId: user.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const farmerLogin = async (req: Request, res: Response) => {
  try {
    const { username, pin } = req.body;
    if (!username || !pin) return res.status(400).json({ message: "Username and PIN required" });

    const user = await prisma.user.findUnique({
      where: { username },
      include: { farmer: true },
    });

    if (!user || !user.farmer) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(pin, user.farmer.pinHash);
    if (!isMatch) return res.status(401).json({ message: "Invalid PIN" });

    const token = jwt.sign(
      { userId: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.json({ message: "Login successful", token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};
