import { z } from "zod";

export const cadastrarClienteSchema = z.object({
  nome: z.string().trim().min(2, "No mínimo 2 letras"),
  email: z.email("E-mail inválido").toLowerCase(),
  senha: z.string().min(6, "No mínimo 6 caracteres"),
  dataNascimento: z.coerce.date().optional(),
  campanhasSegmentadas: z.boolean().default(false),
  receberPromocoes: z.boolean().default(false),
  fidelidade: z.boolean().default(false)
});