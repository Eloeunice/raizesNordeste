import { Router } from "express";
import { validar } from "../middlewares/validar.js";
import { logarUsuarioSchema } from "../schemas/auth.schema.js";
import { logarUsuario } from "../controllers/auth.controller.js";

const authRoutes = Router();

// LOGIN
authRoutes.post("/login", validar(logarUsuarioSchema), logarUsuario);

export default authRoutes;
