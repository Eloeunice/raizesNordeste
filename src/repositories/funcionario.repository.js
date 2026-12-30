import { prisma } from "./prisma.js";

export function buscarFuncionarioPorEmail(email) {
    return prisma.funcionario.findUnique({
        where: {
            email
        }
    })
}

export function cadastrarFuncionario(dados) {
    return prisma.funcionario.create({
        data: {
            nome: dados.nome,
            email: dados.email,
            senhaHash : dados.senhaHash,
            perfil: dados.perfil,
            unidadeId: dados.unidadeId
        }
    })
}