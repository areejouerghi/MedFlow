import express from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const prescription = await prisma.prescription.create({ data: req.body });
    res.json(prescription);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  const prescriptions = await prisma.prescription.findMany({ include: { visit: true } });
  res.json(prescriptions);
});

export default router;
