import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

import clinicRoutes from "./routes/clinicRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import patientRoutes from "./routes/patientRoutes.js";
import visitRoutes from "./routes/visitRoutes.js";
import prescriptionRoutes from "./routes/prescriptionRoutes.js";
import invoiceRoutes from "./routes/invoiceRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// ✅ Routes
app.use("/clinics", clinicRoutes);
app.use("/users", userRoutes);
app.use("/patients", patientRoutes);
app.use("/visits", visitRoutes);
app.use("/prescriptions", prescriptionRoutes);
app.use("/invoices", invoiceRoutes);
app.use("/services", serviceRoutes);

// ✅ Vérification API
app.get("/", (req, res) => res.json({ message: "API MedFlow opérationnelle 🚀" }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Serveur lancé sur http://localhost:${PORT}`));
