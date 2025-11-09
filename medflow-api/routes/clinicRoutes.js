import express from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const router = express.Router();

// Créer une nouvelle clinique
router.post("/", async (req, res) => {
  const { name, tenantId, color, logo } = req.body;

  if (!name || !tenantId) {
    return res.status(400).json({ error: "Le nom et le tenantId sont requis" });
  }

  try {
    const existingClinic = await prisma.clinic.findUnique({ where: { tenantId } });
    if (existingClinic) {
      return res.status(400).json({ error: "Une clinique avec ce tenantId existe déjà" });
    }

    const clinic = await prisma.clinic.create({
      data: { name, tenantId, color, logo },
    });

    res.status(201).json(clinic);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Récupérer toutes les cliniques
router.get("/", async (req, res) => {
  try {
    const clinics = await prisma.clinic.findMany({
      include: {
        users: true,
        patients: true,
      },
    });
    res.json(clinics);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Récupérer une clinique par tenantId
router.get("/:tenantId", async (req, res) => {
  const { tenantId } = req.params;

  try {
    const clinic = await prisma.clinic.findUnique({
      where: { tenantId },
      select: { id: true, name: true, tenantId: true, color: true, logo: true },
    });

    if (!clinic) return res.status(404).json({ error: "Clinique introuvable" });

    res.json(clinic);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
