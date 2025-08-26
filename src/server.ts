import express from "express";   // Framework servidor
import mongoose from "mongoose"; // Conexión a MongoDB
import cors from "cors";         // Permite conectar frontend y backend
import usuarioRoutes from "./routes/usuarioRoutes.js"; // Rutas de usuarios

const app = express();

// Middlewares
app.use(cors());          // Habilita conexión con otros dominios
app.use(express.json());  // Para leer JSON en el body

// Conexión a MongoDB
mongoose.connect("mongodb://localhost:27017/miBD")
  .then(() => console.log("✅ Conectado a MongoDB"))
  .catch(err => console.error("❌ Error:", err));

// Rutas
app.use("/usuarios", usuarioRoutes);

// Levantar servidor
app.listen(4000, () => {
  console.log("🚀 Servidor en http://localhost:4000");
});
