# Diário de processo

Documento onde registro meu processo de tomada de decisões para construção do sistema

## 07/12/2026

### Etapa 1 – Definindo o banco e as relações

Começando pelas entidades principais do nosso banco.

#### Entidades

- **PEDIDO:** id, canalPedido, numeroAcompanhamento, total, createdAt, status, desconto, clientId, unidadeId, funcionarioId
- **produtosPedido:** Id, quantidade, preço, pedidoId, produtoId
- **Cliente:** Id, nome, email, senhaHash, dataNascimento, saldoPontos
- **Funcionario:** Id, nome, email, senhaHash, role, unidadeId
- **UNIDADE:** id, nome, endereço
- **produtosUnidade:** id, preco, periodoStart, periodoEnd, ativoCardapio, unidadeId, produtoId
- **PRODUTO:** id, nome
- **PAGAMENTO:** id, status, tipo, valor, response, pedidoId
- **ESTOQUE:** id, produtoId, quantidadeUnitaria, unidadeId

#### Relacionamentos

- Um pedido tem um cliente; um cliente tem vários pedidos.
- Um pedido tem vários pagamentos; um pagamento tem um pedido.
- Um pedido tem uma unidade; uma unidade tem vários pedidos.
- Um pedido tem vários produtos; vários produtos têm vários pedidos.
- Um funcionário pertence a uma unidade, e uma unidade pode ter vários funcionários.
- Um produto pertence a várias unidades, e várias unidades têm vários produtos.
- Um estoque tem uma unidade; uma unidade tem um estoque.

#### Roles

- **admin:** acesso a todas as unidades; único que pode cadastrar o gerente.
- **gerente:** cadastra os funcionários; vê tudo da sua unidade.
- **atendente:** cadastra pedido; vê estoque e cardápio da sua unidade.
- **cozinha:** altera o status do pedido; vê o pedido.
- **cliente:** vê o cardápio, faz pedido e acompanha o status.

#### Status

- esperando_por_pagamento
- em progresso
- finalizado
- entregue
- cancelado

#### Dúvidas que eu tive

1. Apenas a matriz cadastra os gerentes?
   **Sim.**
2. O pedido é por cliente, mas o cliente é por unidade ou o cadastro dele vale para todas as unidades?
   **O cadastro do cliente é pela rede.**
3. O estoque deve ser de produto e o cardápio por receita, né? Mas como interligamos isso?
   **Optei pelo estoque por produto (porções disponíveis por unidade), por ser mais simples dentro do prazo. O controle por insumo com ficha técnica (receita) fica documentado como evolução proposta, o que também atenderia às receitas que variam por região.**
4. Como colocamos as promoções e o programa de fidelização no banco?
   **Fidelidade: campo `saldoPontos` no cliente. Promoção: campo `desconto` no pedido, com a regra descrita no documento (o roteiro aceita promoção como regra documentada). O extrato de pontos e uma tabela de promoções ficam como evolução proposta.**
5. O estudo de caso diz que há unidades completas e reduzidas, e que a matriz quer relatórios por região. O que a unidade precisa guardar para responder a isso?
   **Em aberto: decidir antes de desenhar o DER.**

---

### Movimentação de estoque

Sempre que um pedido é feito e pago, há uma mudança no estoque, e ela deve ser feita de forma automática.

A entrada de itens no estoque deve ser cadastrada pelo gerente.

Tabelas envolvidas:

- **ESTOQUE:** id, produtoId, quantidadeUnitaria, unidadeId (tem a quantidade de produtos)
- **PEDIDO:** id, canalPedido, numeroAcompanhamento, total, createdAt, status, clientId, unidadeId, funcionarioId
- **produtosUnidade:** id, preco, periodoStart, periodoEnd, ativoCardapio, unidadeId, produtoId
- **produtosPedido:** Id, quantidade, preço, pedidoId, produtoId

A movimentação vai olhar para o **produtosPedido**.

- **MOVIMENTAÇÃO DE ESTOQUE:** id, dataHora, tipo (ENTRADA ou SAIDA, sem acento), produtoId, unidadeId, quantidade, produtosPedidoId (opcional, só na venda) e funcionarioId (opcional, obrigatório na entrada)

---

### Log de auditoria (cancelamento, desconto e ajustes)

- **LOG DE AUDITORIA:** id, ação (CANCELAMENTO, DESCONTO, AJUSTE_ESTOQUE, ACESSO_DADOS_SENSIVEIS, MUDANCA_STATUS, CRIACAO_PEDIDO), registroId, descrição, antes, depois, unidadeId, tipoAutor, dataHora, autorId, entidade

---

### Fidelização e LGPD

O cliente irá aceitar a LGPD no cadastro, por meio de caixinhas opcionais.

LGPD mínimo: finalidade + minimização + cuidado com dados pessoais/sensíveis.

- **CONSENTIMENTO:** id, clienteId, finalidade (FIDELIDADE, CAMPANHAS e RECEBER_PROMOCOES), aceito, dataHora

---

### Decisões finais do dia

**Convenções**

- Banco todo em português: nomes de tabelas, colunas e valores dos enums (maiúsculas, com sublinhado, sem acento).
- Nas listas de colunas, a chave estrangeira fica só no lado "muitos" do relacionamento; os relacionamentos são escritos à parte, com cardinalidade mínima e máxima.

**Mudanças em relação às versões anteriores**

- **CARDÁPIO** deixou de ser tabela: o cardápio da unidade é uma consulta em `PRODUTOS_UNIDADE`.
- **ESTOQUE:** uma linha por produto em cada unidade (e não "uma unidade tem um estoque"), com restrição de um registro por (unidade, produto).
- **PAGAMENTO:** `response` foi substituído pelos campos necessários do retorno do gateway (`idTransacao`, `motivoRecusa`, `processadoEm`), para não guardar dados sensíveis.
- **PEDIDO:** ganhou `pontosUsados`, para saber quantos pontos debitar no resgate. O `total` é o valor final, já com o desconto.
- **FUNCIONARIO:** `role` virou `perfil`, com os valores ADMIN, GERENTE, ATENDENTE e COZINHA. CLIENTE existe como perfil só no token.

**Enums**

- canalPedido: APP, TOTEM, BALCAO, PICKUP, WEB
- Status do pedido: ESPERANDO_POR_PAGAMENTO, EM_PROGRESSO, FINALIZADO, ENTREGUE, CANCELADO
- Status do pagamento: AGUARDANDO, APROVADO, RECUSADO, EXPIRADO (quando o gateway não responde)
- Tipo de pagamento: PIX, CREDITO, DEBITO (dinheiro retirado, porque não passa pelo serviço externo)
- Tipo de movimentação: ENTRADA, SAIDA (devolução por cancelamento = ENTRADA com `produtosPedidoId` preenchido)
- Finalidade do consentimento: FIDELIDADE, CAMPANHAS_SEGMENTADAS, RECEBER_PROMOCOES
- Tipo de autor no log: FUNCIONARIO, CLIENTE, SISTEMA

**Regras de negócio**

- O cliente precisa ter cadastro para fazer pedido, inclusive no balcão.
- No balcão, o pedido registra o funcionário que o criou (`funcionarioId` obrigatório quando `canalPedido = BALCAO`).
- `numeroAcompanhamento` é o número que a cozinha e o cliente usam para acompanhar o pedido; recomeça por unidade a cada dia.
- O admin não pertence a nenhuma unidade (`unidadeId` vazio só para ADMIN). O gerente cadastra funcionários apenas da própria unidade.
- A entrada de estoque é lançada pelo gerente. Saídas automáticas têm `funcionarioId` vazio, o que indica que foram feitas pelo sistema.
- Na aprovação do pagamento, na mesma transação: baixa do estoque, débito dos pontos usados e crédito dos pontos novos. Pagamento recusado ou expirado não altera nada.
- Fidelidade: 1 ponto a cada R$ 5 pagos, arredondando para baixo; 1 ponto = R$ 0,25 de desconto. Só pontua quem aceitou a finalidade FIDELIDADE.
- Cancelamento depois de pago: o estoque volta como ENTRADA, os pontos usados retornam ao saldo e os pontos ganhos são retirados.
- Consentimento coletado no cadastro, por finalidade, gravado com data e hora. A data de nascimento é opcional e só é usada por quem aceitou CAMPANHAS_SEGMENTADAS.
- Frequência e idade não são guardadas: são calculadas a partir do histórico de pedidos e da data de nascimento.
- Os campos de antes e depois do log de auditoria não guardam dados pessoais completos.

**Fica como evolução proposta**

- Estoque por insumo com ficha técnica (receitas).
- Extrato de pontos, no lugar do saldo direto.
- Tabela de promoções.
- Rota para o cliente alterar ou revogar o consentimento depois do cadastro.
- Campanhas segmentadas.

**Pendências para a fase da API**

- Transições de status permitidas e quem pode fazer cada uma.
- Tempo limite para o pagamento ficar EXPIRADO.
- Conferir o estoque de novo na aprovação do pagamento.
- Quem pode cancelar pedido e quem altera cardápio e preço.

---
