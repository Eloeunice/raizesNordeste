import { AppError } from "../errors/AppError.js";
import { buscarPorEmail, cadastrar } from "../repositories/cliente.repository.js";
import { buscarFuncionarioPorEmail } from "../repositories/funcionario.repository.js"
import bcrypt from "bcryptjs";


export async function cadastrarCliente(dados) {
        const cliente = await buscarPorEmail(dados.email);
        const funcionario = await buscarFuncionarioPorEmail(dados.email)
          if (cliente || funcionario) {
            throw new AppError(409, "EMAIL_JA_CADASTRADO", "E-mail já cadastrado");
  }
    

    const senhaHash = await bcrypt.hash(dados.senha,10)

    const clienteCriado = await cadastrar({...dados,senhaHash})

    return {id: clienteCriado.id, nome: clienteCriado.nome ,email:clienteCriado.email}
}