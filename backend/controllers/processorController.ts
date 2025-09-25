import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { hashPin, compareHash } from "../utils/hash";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const prisma = new PrismaClient();
const validCodes = ["PROCESSOR2025", "AGRI123", "HERB999"];
const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey"; 
const JWT_EXPIRES_IN = "7d"; 

export const processorSignup = async (req: Request, res: Response) => {
  const { username, displayName, email, pin, registrationCode, deviceId, licenseNumber, contactName, phone, address } = req.body;

  if (!username || !displayName || !pin || !registrationCode || !deviceId || !licenseNumber || !contactName || !phone || !address) {
    return res.status(400).json({ message: "Missing required fields." });
  }

  if (!validCodes.includes(registrationCode)) {
    return res.status(403).json({ message: "Invalid registration code" });
  }

  try {
    const existingUser = await prisma.user.findUnique({ where: { username } });
    if (existingUser) return res.status(400).json({ message: "Username already exists." });

    const pinHash = await hashPin(pin);

    const user = await prisma.user.create({
      data: {
        username,
        displayName,
        email,
        role: "PROCESSOR",
        registrationCode,
        passwordHash: pinHash,
      },
    });

    const processor = await prisma.processor.create({
      data: {
        userId: user.id,
        name: displayName,
        processorId: "PROC_" + Math.random().toString(36).substring(2, 8).toUpperCase(),
        licenseNumber,
        contactName,
        phone,
        address,
      },
    });

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.status(201).json({
      message: "Processor registered successfully.",
      token,
      user: { 
        id: user.id, 
        username: user.username, 
        displayName: user.displayName, 
        role: user.role, 
        processorId: processor.processorId 
      },
    });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: "Internal server error." });
  }
};

export const processorLogin = async (req: Request, res: Response) => {
  const { username, pin } = req.body;

  if (!username || !pin) {
    return res.status(400).json({ message: "Missing username or PIN" });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { username },
      include: { processor: true },
    });

    if (!user || user.role !== "PROCESSOR") {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    if (!user.passwordHash) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isValid = await compareHash(pin, user.passwordHash);
    if (!isValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        username: user.username,
        displayName: user.displayName,
        role: user.role,
        processorId: user.processor?.processorId,
      },
    });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};