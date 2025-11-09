import express from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const patient = await prisma.patient.create({ data: req.body });
    res.json(patient);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  const patients = await prisma.patient.findMany({ include: { clinic: true, visits: true } });
  res.json(patients);
});

export default router;
