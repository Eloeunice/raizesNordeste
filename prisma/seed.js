import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const SENHA_TESTE = "Senha@123";

async function main() {
  const senhaHash = await bcrypt.hash(SENHA_TESTE, 10);

  // 1. Unidades
  const norte = await prisma.unidade.create({
    data: {
      nome: "Raízes Norte",
      endereco: "Avenida Brasil, 5643",
      regiao: "NORTE",
      formatoOperacao: "COMPLETA",
    },
  });

  const recife = await prisma.unidade.create({
    data: {
      nome: "Raízes Recife",
      endereco: "Rua da Aurora, 120",
      regiao: "NORDESTE",
      formatoOperacao: "REDUZIDA",
    },
  });

  // 2. Produtos
  const tapioca = await prisma.produto.create({ data: { nome: "Tapioca de carne de sol" } });
  const cuscuz = await prisma.produto.create({ data: { nome: "Cuscuz com queijo coalho" } });
  const baiao = await prisma.produto.create({ data: { nome: "Baião de dois" } });
  const suco = await prisma.produto.create({ data: { nome: "Suco de cajá" } });
  const canjica = await prisma.produto.create({ data: { nome: "Canjica junina" } });

  // 3. Cardápio de cada unidade (o baião só existe na unidade completa)
  const periodoJunino = {
    inicioPeriodo: new Date("2027-06-01"),
    fimPeriodo: new Date("2027-06-30"),
  };

  await prisma.produtoUnidade.createMany({
    data: [
      { unidadeId: norte.id, produtoId: tapioca.id, preco: "18.90" },
      { unidadeId: norte.id, produtoId: cuscuz.id, preco: "14.50" },
      { unidadeId: norte.id, produtoId: baiao.id, preco: "32.00" },
      { unidadeId: norte.id, produtoId: suco.id, preco: "9.00" },
      { unidadeId: norte.id, produtoId: canjica.id, preco: "12.00", ...periodoJunino },
      { unidadeId: recife.id, produtoId: tapioca.id, preco: "16.90" },
      { unidadeId: recife.id, produtoId: cuscuz.id, preco: "12.50" },
      { unidadeId: recife.id, produtoId: suco.id, preco: "8.00" },
    ],
  });

  // 4. Estoque (baião com saldo 1, para testar o erro 409)
  await prisma.estoque.createMany({
    data: [
      { unidadeId: norte.id, produtoId: tapioca.id, quantidadeUnitaria: 50 },
      { unidadeId: norte.id, produtoId: cuscuz.id, quantidadeUnitaria: 40 },
      { unidadeId: norte.id, produtoId: baiao.id, quantidadeUnitaria: 1 },
      { unidadeId: norte.id, produtoId: suco.id, quantidadeUnitaria: 60 },
      { unidadeId: norte.id, produtoId: canjica.id, quantidadeUnitaria: 20 },
      { unidadeId: recife.id, produtoId: tapioca.id, quantidadeUnitaria: 30 },
      { unidadeId: recife.id, produtoId: cuscuz.id, quantidadeUnitaria: 25 },
      { unidadeId: recife.id, produtoId: suco.id, quantidadeUnitaria: 40 },
    ],
  });

  // 5. Funcionários (o ADMIN não pertence a nenhuma unidade)
  await prisma.funcionario.createMany({
    data: [
      { nome: "Admin Matriz", email: "admin@example.com", senhaHash, perfil: "ADMIN" },
      { nome: "Gerente Norte", email: "gerente@example.com", senhaHash, perfil: "GERENTE", unidadeId: norte.id },
      { nome: "Atendente Norte", email: "atendente@example.com", senhaHash, perfil: "ATENDENTE", unidadeId: norte.id },
      { nome: "Cozinha Norte", email: "cozinha@example.com", senhaHash, perfil: "COZINHA", unidadeId: norte.id },
      { nome: "Atendente Recife", email: "atendente.recife@example.com", senhaHash, perfil: "ATENDENTE", unidadeId: recife.id },
    ],
  });

  // 6. Cliente com um consentimento por finalidade (RN21)
  await prisma.cliente.create({
    data: {
      nome: "Cliente Teste",
      email: "cliente@example.com",
      senhaHash,
      consentimentos: {
        create: [
          { finalidade: "FIDELIDADE", aceito: true },
          { finalidade: "CAMPANHAS_SEGMENTADAS", aceito: false },
          { finalidade: "RECEBER_PROMOCOES", aceito: false },
        ],
      },
    },
  });

  console.log("Seed concluído.");
}

main()
  .catch((erro) => {
    console.error(erro);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());