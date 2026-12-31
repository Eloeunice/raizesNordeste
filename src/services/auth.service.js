import { AppError } from "../errors/AppError.js";
import { buscarPorEmail } from "../repositories/cliente.repository.js";
import { buscarFuncionarioPorEmail } from "../repositories/funcionario.repository.js";
import bcrypt from "bcryptjs";
import { gerarToken } from "../utils/jwt.js";

export async function logar(dados) {
  const cliente = await buscarPorEmail(dados.email);
  const funcionario = await buscarFuncionarioPorEmail(dados.email);

  const usuario = cliente || funcionario;
  if (!usuario) {
    throw new AppError(401, "CREDENCIAL_INVALIDA", "Email ou senha inválidos");
  }

  const senhaCorreta = await bcrypt.compare(dados.senha, usuario.senhaHash);
  if (!senhaCorreta) {
    throw new AppError(401, "CREDENCIAL_INVALIDA", "Email ou senha inválidos");
  }

  const perfil = funcionario ? funcionario.perfil : "CLIENTE";

  const token = gerarToken({
    id: usuario.id,
    perfil: perfil,
    unidadeId: usuario.unidadeId,
  });

  return {
    accessToken: token,
    tokenType: "Bearer",
    expiresIn: Number(process.env.JWT_EXPIRES_IN),
    user: {
      id: usuario.id,
      nome: usuario.nome,
      perfil,
    },
  };
}
