import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { hashPin, compareHash } from "../utils/hash";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const prisma = new PrismaClient();
const validCodes = ["LAB2025", "HEALTH123", "DIAG999"];
const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";
const JWT_EXPIRES_IN = "7d";

export const laboratorySignup = async (req: Request, res: Response) => {
  try {
    const {
      username,
      displayName,
      labName, // frontend passes this
      licenseNumber,
      email,
      phone,
      address,
      pin,
      confirmPin,
      registrationCode,
    } = req.body;

    // Required field validation
    if (!username || !displayName || !labName || !licenseNumber || !pin || !registrationCode) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    if (pin !== confirmPin) {
      return res.status(400).json({ message: "PINs do not match" });
    }

    if (!validCodes.includes(registrationCode)) {
      return res.status(403).json({ message: "Invalid registration code" });
    }

    // Check if username exists
    const existingUser = await prisma.user.findUnique({ where: { username } });
    if (existingUser) return res.status(409).json({ message: "Username already exists" });

    // Hash PIN
    const pinHash = await hashPin(pin);

    // Create User
    const user = await prisma.user.create({
      data: {
        username,
        displayName,
        email: email || null,
        role: "LAB",
        authMethod: "PIN",
        registrationCode,
        passwordHash: pinHash,
      },
    });

    // Create Lab
    const laboratory = await prisma.lab.create({
      data: {
        userId: user.id,
        name: labName, // use labName instead of displayName
        licenseNumber,
        email: email || null,
        phone: phone || null,
        address: address || null,
      },
    });

    // Generate JWT
    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

    res.status(201).json({
      message: "Laboratory registered successfully.",
      token,
      user: {
        id: user.id,
        username: user.username,
        displayName: user.displayName,
        role: user.role,
        labId: laboratory.id, // correct lab ID
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const laboratoryLogin = async (req: Request, res: Response) => {
  const { username, pin } = req.body;

  if (!username || !pin) {
    return res.status(400).json({ message: "Missing username or PIN" });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { username },
      include: { lab: true },
    });

    if (!user || user.role !== "LAB") {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    if (!user.passwordHash) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isValid = await compareHash(pin, user.passwordHash);
    if (!isValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        username: user.username,
        displayName: user.displayName,
        role: user.role,
        labId: user.lab?.id,
      },
    });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getLabs = async (req: Request, res: Response) => {
  try {
    const labs = await prisma.lab.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        address: true,
        licenseNumber: true,
        userId: true,
      },
    });

    res.status(200).json({ labs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch labs" });
  }
};
