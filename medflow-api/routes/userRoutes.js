import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const router = express.Router();

// Secret pour JWT (à stocker dans .env pour production)
const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

// ===================== REGISTER =====================
router.post("/register", async (req, res) => {
  const { tenantId, email, name, role, password } = req.body;

  // Vérifications
  if (!email || !password || !name || !role) {
    return res.status(400).json({ error: "Tous les champs sont requis" });
  }

  // Pour les rôles non-admin, tenantId est obligatoire
  if (role !== "ADMIN" && !tenantId) {
    return res.status(400).json({ error: "Tenant ID requis pour ce rôle" });
  }

  try {
    // Vérifier si l'utilisateur existe déjà
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) return res.status(400).json({ error: "Email déjà utilisé" });

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Construire l'objet à envoyer à Prisma
    const data = {
      email,
      name,
      role,
      password: hashedPassword,
    };

    // Si ce n'est pas un admin, connecter l'utilisateur à la clinique via tenantId
    if (role !== "ADMIN") {
      data.clinic = { connect: { tenantId } };
    }

    // Créer l'utilisateur
    const user = await prisma.user.create({ data });

    res.status(201).json({ message: "Utilisateur créé avec succès", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// ===================== LOGIN =====================
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email et mot de passe requis" });
  }

  try {
    // Trouver l'utilisateur
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(400).json({ error: "Utilisateur non trouvé" });
    }

    // Vérifier le mot de passe
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ error: "Mot de passe incorrect" });
    }

    // Générer un token JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ message: "Connexion réussie", token, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===================== GET USERS =====================
router.get("/", async (req, res) => {
  try {
    const users = await prisma.user.findMany({ include: { clinic: true } });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
