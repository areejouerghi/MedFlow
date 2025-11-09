import express from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const service = await prisma.service.create({ data: req.body });
    res.json(service);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  const services = await prisma.service.findMany({ include: { clinic: true } });
  res.json(services);
});

export default router;
