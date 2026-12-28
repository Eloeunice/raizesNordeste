-- CreateEnum
CREATE TYPE "canal_pedido" AS ENUM ('APP', 'TOTEM', 'BALCAO', 'PICKUP', 'WEB');

-- CreateEnum
CREATE TYPE "status_pedido" AS ENUM ('AGUARDANDO_PAGAMENTO', 'EM_PREPARO', 'PRONTO', 'ENTREGUE', 'CANCELADO');

-- CreateEnum
CREATE TYPE "perfil_funcionario" AS ENUM ('ADMIN', 'GERENTE', 'ATENDENTE', 'COZINHA');

-- CreateEnum
CREATE TYPE "status_pagamento" AS ENUM ('AGUARDANDO', 'APROVADO', 'RECUSADO', 'EXPIRADO');

-- CreateEnum
CREATE TYPE "tipo_pagamento" AS ENUM ('PIX', 'CREDITO', 'DEBITO');

-- CreateEnum
CREATE TYPE "tipo_movimentacao" AS ENUM ('ENTRADA', 'SAIDA');

-- CreateEnum
CREATE TYPE "finalidade_consentimento" AS ENUM ('FIDELIDADE', 'CAMPANHAS_SEGMENTADAS', 'RECEBER_PROMOCOES');

-- CreateEnum
CREATE TYPE "acao_auditoria" AS ENUM ('CRIACAO_PEDIDO', 'MUDANCA_STATUS', 'CANCELAMENTO', 'DESCONTO', 'AJUSTE_ESTOQUE', 'ACESSO_DADOS_SENSIVEIS');

-- CreateEnum
CREATE TYPE "tipo_autor" AS ENUM ('FUNCIONARIO', 'CLIENTE', 'SISTEMA');

-- CreateEnum
CREATE TYPE "regiao_unidade" AS ENUM ('NORTE', 'NORDESTE', 'CENTRO_OESTE', 'SUDESTE', 'SUL');

-- CreateEnum
CREATE TYPE "formato_operacao" AS ENUM ('COMPLETA', 'REDUZIDA');

-- CreateTable
CREATE TABLE "UNIDADE" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "endereco" TEXT NOT NULL,
    "regiao" "regiao_unidade" NOT NULL,
    "formatoOperacao" "formato_operacao" NOT NULL,

    CONSTRAINT "UNIDADE_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PRODUTO" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,

    CONSTRAINT "PRODUTO_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CLIENTE" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senhaHash" TEXT NOT NULL,
    "dataNascimento" DATE,
    "saldoPontos" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "CLIENTE_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FUNCIONARIO" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senhaHash" TEXT NOT NULL,
    "perfil" "perfil_funcionario" NOT NULL,
    "unidadeId" INTEGER,

    CONSTRAINT "FUNCIONARIO_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PRODUTOS_UNIDADE" (
    "id" SERIAL NOT NULL,
    "preco" DECIMAL(10,2) NOT NULL,
    "inicioPeriodo" DATE,
    "fimPeriodo" DATE,
    "ativoCardapio" BOOLEAN NOT NULL DEFAULT true,
    "unidadeId" INTEGER NOT NULL,
    "produtoId" INTEGER NOT NULL,

    CONSTRAINT "PRODUTOS_UNIDADE_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ESTOQUE" (
    "id" SERIAL NOT NULL,
    "quantidadeUnitaria" INTEGER NOT NULL,
    "unidadeId" INTEGER NOT NULL,
    "produtoId" INTEGER NOT NULL,

    CONSTRAINT "ESTOQUE_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CONSENTIMENTO" (
    "id" SERIAL NOT NULL,
    "finalidade" "finalidade_consentimento" NOT NULL,
    "aceito" BOOLEAN NOT NULL,
    "dataHora" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "clienteId" INTEGER NOT NULL,

    CONSTRAINT "CONSENTIMENTO_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LOG_AUDITORIA" (
    "id" SERIAL NOT NULL,
    "dataHora" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "acao" "acao_auditoria" NOT NULL,
    "entidade" TEXT NOT NULL,
    "registroId" INTEGER NOT NULL,
    "descricao" TEXT,
    "valorAnterior" TEXT,
    "valorNovo" TEXT,
    "tipoAutor" "tipo_autor" NOT NULL,
    "autorId" INTEGER,
    "unidadeId" INTEGER,

    CONSTRAINT "LOG_AUDITORIA_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PEDIDO" (
    "id" SERIAL NOT NULL,
    "canalPedido" "canal_pedido" NOT NULL,
    "numeroAcompanhamento" INTEGER NOT NULL,
    "status" "status_pedido" NOT NULL DEFAULT 'AGUARDANDO_PAGAMENTO',
    "desconto" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "pontosUsados" INTEGER NOT NULL DEFAULT 0,
    "total" DECIMAL(10,2) NOT NULL,
    "motivoCancelamento" TEXT,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "clienteId" INTEGER,
    "unidadeId" INTEGER NOT NULL,
    "funcionarioId" INTEGER,

    CONSTRAINT "PEDIDO_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PRODUTOS_PEDIDO" (
    "id" SERIAL NOT NULL,
    "quantidade" INTEGER NOT NULL,
    "precoUnitario" DECIMAL(10,2) NOT NULL,
    "pedidoId" INTEGER NOT NULL,
    "produtoId" INTEGER NOT NULL,

    CONSTRAINT "PRODUTOS_PEDIDO_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PAGAMENTO" (
    "id" SERIAL NOT NULL,
    "status" "status_pagamento" NOT NULL,
    "tipo" "tipo_pagamento" NOT NULL,
    "valor" DECIMAL(10,2) NOT NULL,
    "idTransacao" TEXT,
    "motivoRecusa" TEXT,
    "processadoEm" TIMESTAMP(3),
    "pedidoId" INTEGER NOT NULL,

    CONSTRAINT "PAGAMENTO_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MOVIMENTACAO_ESTOQUE" (
    "id" SERIAL NOT NULL,
    "dataHora" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tipo" "tipo_movimentacao" NOT NULL,
    "quantidade" INTEGER NOT NULL,
    "produtoId" INTEGER NOT NULL,
    "unidadeId" INTEGER NOT NULL,
    "produtosPedidoId" INTEGER,
    "funcionarioId" INTEGER,

    CONSTRAINT "MOVIMENTACAO_ESTOQUE_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CLIENTE_email_key" ON "CLIENTE"("email");

-- CreateIndex
CREATE UNIQUE INDEX "FUNCIONARIO_email_key" ON "FUNCIONARIO"("email");

-- CreateIndex
CREATE UNIQUE INDEX "PRODUTOS_UNIDADE_unidadeId_produtoId_key" ON "PRODUTOS_UNIDADE"("unidadeId", "produtoId");

-- CreateIndex
CREATE UNIQUE INDEX "ESTOQUE_unidadeId_produtoId_key" ON "ESTOQUE"("unidadeId", "produtoId");

-- AddForeignKey
ALTER TABLE "FUNCIONARIO" ADD CONSTRAINT "FUNCIONARIO_unidadeId_fkey" FOREIGN KEY ("unidadeId") REFERENCES "UNIDADE"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PRODUTOS_UNIDADE" ADD CONSTRAINT "PRODUTOS_UNIDADE_unidadeId_fkey" FOREIGN KEY ("unidadeId") REFERENCES "UNIDADE"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PRODUTOS_UNIDADE" ADD CONSTRAINT "PRODUTOS_UNIDADE_produtoId_fkey" FOREIGN KEY ("produtoId") REFERENCES "PRODUTO"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ESTOQUE" ADD CONSTRAINT "ESTOQUE_unidadeId_fkey" FOREIGN KEY ("unidadeId") REFERENCES "UNIDADE"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ESTOQUE" ADD CONSTRAINT "ESTOQUE_produtoId_fkey" FOREIGN KEY ("produtoId") REFERENCES "PRODUTO"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CONSENTIMENTO" ADD CONSTRAINT "CONSENTIMENTO_clienteId_fkey" FOREIGN KEY ("clienteId") REFERENCES "CLIENTE"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LOG_AUDITORIA" ADD CONSTRAINT "LOG_AUDITORIA_unidadeId_fkey" FOREIGN KEY ("unidadeId") REFERENCES "UNIDADE"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PEDIDO" ADD CONSTRAINT "PEDIDO_clienteId_fkey" FOREIGN KEY ("clienteId") REFERENCES "CLIENTE"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PEDIDO" ADD CONSTRAINT "PEDIDO_unidadeId_fkey" FOREIGN KEY ("unidadeId") REFERENCES "UNIDADE"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PEDIDO" ADD CONSTRAINT "PEDIDO_funcionarioId_fkey" FOREIGN KEY ("funcionarioId") REFERENCES "FUNCIONARIO"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PRODUTOS_PEDIDO" ADD CONSTRAINT "PRODUTOS_PEDIDO_pedidoId_fkey" FOREIGN KEY ("pedidoId") REFERENCES "PEDIDO"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PRODUTOS_PEDIDO" ADD CONSTRAINT "PRODUTOS_PEDIDO_produtoId_fkey" FOREIGN KEY ("produtoId") REFERENCES "PRODUTO"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PAGAMENTO" ADD CONSTRAINT "PAGAMENTO_pedidoId_fkey" FOREIGN KEY ("pedidoId") REFERENCES "PEDIDO"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MOVIMENTACAO_ESTOQUE" ADD CONSTRAINT "MOVIMENTACAO_ESTOQUE_produtoId_fkey" FOREIGN KEY ("produtoId") REFERENCES "PRODUTO"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MOVIMENTACAO_ESTOQUE" ADD CONSTRAINT "MOVIMENTACAO_ESTOQUE_unidadeId_fkey" FOREIGN KEY ("unidadeId") REFERENCES "UNIDADE"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MOVIMENTACAO_ESTOQUE" ADD CONSTRAINT "MOVIMENTACAO_ESTOQUE_produtosPedidoId_fkey" FOREIGN KEY ("produtosPedidoId") REFERENCES "PRODUTOS_PEDIDO"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MOVIMENTACAO_ESTOQUE" ADD CONSTRAINT "MOVIMENTACAO_ESTOQUE_funcionarioId_fkey" FOREIGN KEY ("funcionarioId") REFERENCES "FUNCIONARIO"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "ESTOQUE" ADD CONSTRAINT "estoque_saldo_nao_negativo" CHECK ("quantidadeUnitaria" >= 0);
ALTER TABLE "CLIENTE" ADD CONSTRAINT "cliente_pontos_nao_negativo" CHECK ("saldoPontos" >= 0);
ALTER TABLE "PRODUTOS_PEDIDO" ADD CONSTRAINT "item_quantidade_positiva" CHECK ("quantidade" > 0);
ALTER TABLE "PRODUTOS_PEDIDO" ADD CONSTRAINT "item_preco_nao_negativo" CHECK ("precoUnitario" >= 0);
ALTER TABLE "MOVIMENTACAO_ESTOQUE" ADD CONSTRAINT "movimentacao_quantidade_positiva" CHECK ("quantidade" > 0);
ALTER TABLE "PRODUTOS_UNIDADE" ADD CONSTRAINT "produto_unidade_preco_nao_negativo" CHECK ("preco" >= 0);