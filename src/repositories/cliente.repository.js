import { prisma } from "./prisma.js"

export function cadastrar(dados) {
    return prisma.cliente.create({
     data: {
      nome: dados.nome,
      email: dados.email,
      senhaHash: dados.senhaHash,
      dataNascimento: dados.dataNascimento,
      consentimentos: {
        create: [
          { finalidade: "FIDELIDADE", aceito: dados.fidelidade },
          { finalidade: "CAMPANHAS_SEGMENTADAS", aceito: dados.campanhasSegmentadas },
          { finalidade: "RECEBER_PROMOCOES", aceito: dados.receberPromocoes },
        ],
      },
    }
    })
}

export function buscarPorEmail(email) {
    return prisma.cliente.findUnique({
        where: {
            email
        }
    })
}