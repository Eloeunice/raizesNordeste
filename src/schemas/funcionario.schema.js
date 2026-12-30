import { z } from "zod";

export const cadastrarFuncionarioSchema = z.object({
  nome: z.string().trim().min(2, "No mínimo 2 letras"),
  email: z.email("E-mail inválido").toLowerCase(),
  senha: z.string().min(6, "No mínimo 6 caracteres"),
  unidadeId: z.int().positive().optional(),
  perfil: z.enum(['ADMIN','GERENTE','ATENDENTE','COZINHA'])
}).refine(
    (dados) => dados.perfil === "ADMIN" || dados.unidadeId !== undefined,
  { path: ["unidadeId"], message: "Informe a unidade do funcionario" }
);