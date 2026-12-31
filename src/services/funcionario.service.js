import { AppError } from "../errors/AppError.js";
import bcrypt from "bcryptjs";
import {
  buscarFuncionarioPorEmail,
  cadastrarFuncionario,
} from "../repositories/funcionario.repository.js";
import { buscarPorEmail } from "../repositories/cliente.repository.js";
import { buscarUnidadePorId } from "../repositories/unidade.repository.js";

export async function registrarFuncionario(dados) {
  const cliente = await buscarPorEmail(dados.email);
  const funcionario = await buscarFuncionarioPorEmail(dados.email);
  if (cliente || funcionario) {
    throw new AppError(409, "EMAIL_JA_CADASTRADO", "E-mail já cadastrado");
  }

  if (dados.unidadeId) {
    if (!unidadeExiste) {
      throw new AppError(
        404,
        "UNIDADE_NAO_ENCONTRADA",
        "Unidade informada não existe",
      );
    }
  }
  const unidadeExiste = await buscarUnidadePorId(dados.unidadeId);

  const senhaHash = await bcrypt.hash(dados.senha, 10);
  const funcionarioCriado = await cadastrarFuncionario({ ...dados, senhaHash });

  return {
    id: funcionarioCriado.id,
    nome: funcionarioCriado.nome,
    email: funcionarioCriado.email,
    perfil: funcionarioCriado.perfil,
    unidadeId: funcionarioCriado.unidadeId,
  };
}
