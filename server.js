import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import aislamientoRoutes from "./routes/aislamiento.js";
import "./db/conexion.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Ruta principal de prueba
app.get("/api/test", (req, res) => {
    res.json({ message: "Backend funcionando correctamente 🚀" });
});

// ✅ Rutas del sistema (aislamiento)
app.use("/api/aislamiento", aislamientoRoutes);

// ✅ Configuración del puerto
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor backend corriendo en http://localhost:${PORT}`);
    console.log("✅ Conectado a la base de datos MySQL");
});
