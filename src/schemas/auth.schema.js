import { z } from "zod";

export const logarUsuarioSchema = z.object({
  email: z.email("E-mail inválido").toLowerCase(),
  senha: z.string().min(6, "No mínimo 6 caracteres")
});