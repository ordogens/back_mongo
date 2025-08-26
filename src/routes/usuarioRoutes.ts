import { Router} from "express";
import type { Request, Response } from "express";
import Usuario from "../models/usuarios.js";

const router = Router();

// Crear usuario (POST /usuarios)
router.post("/", async (req: Request, res: Response) => {
  try {
    const usuario = new Usuario(req.body); // Datos del body
    await usuario.save();                  // Guardar en la BD
    res.status(201).json(usuario);         // Responder con el usuario creado
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Obtener usuarios (GET /usuarios)
router.get("/", async (_req: Request, res: Response) => {
  try {
    const usuarios = await Usuario.find(); // Busca todos
    res.json(usuarios);                    // Responder con lista
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
