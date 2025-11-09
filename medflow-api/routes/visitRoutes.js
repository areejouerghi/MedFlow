import express from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const visit = await prisma.visit.create({ data: req.body });
    res.json(visit);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  const visits = await prisma.visit.findMany({
    include: { patient: true, doctor: true, invoice: true, prescription: true },
  });
  res.json(visits);
});

export default router;
