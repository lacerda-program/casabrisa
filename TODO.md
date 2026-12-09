# TODO — Casa Brisa

## Página inicial, apresentação da casa e quartos — concluído
- [x] “um pequeno hotel em uruçuca ilheus que na vdd nao é um hotel e sim uma casa na praia” — apresentar como casa de praia em Uruçuca/Ilhéus, Bahia, não como hotel.
- [x] “tem 6 quartos ao todo e cabem 16 pessoas, sendo em cima 4 quartos e em baixo 2” — mostrar seis quartos, quatro no piso superior e dois no térreo, e capacidade total informada de até 16 pessoas.
- [x] “somente 1 com ar condicionado e que cabem nesse quarto 6 pessoas, 1 cama de casal, 1 cochao de casal e 1 beliche” — identificar o quarto térreo conhecido com ar-condicionado, capacidade até seis, uma cama de casal, um colchão de casal e um beliche; não inventar atributos dos demais quartos.
- [x] Exibir a opção de escolher a preferência de quarto sem prometer alocação ou disponibilidade ainda não verificada.
- [x] Apresentar as comodidades confirmadas: cozinha no térreo; dois banheiros (um por andar); sala com sofá e TV; área de estar com mesa; garagem para aproximadamente 4–5 carros pequenos.

## Fluxo e envio de solicitação de estadia — concluído
- [x] “escolher as datas que vai ficar, de que dia ate que dia” — permitir escolher check-in e check-out e validar o período.
- [x] “escolher o quarto da sua preferencia” — permitir selecionar a preferência por um dos seis quartos.
- [x] “o cliente que ve podera escolher a data que vai ficar, de que dia ate que dia... horario que vai chegar e sair, e etc...” — coletar datas e horários estimados de chegada e saída, quantidade de hóspedes e informações de contato antes do envio.
- [x] Respeitar o máximo informado de 16 hóspedes; o envio gera um pedido `PENDENTE`, não confirma a reserva nem avisa automaticamente o anfitrião.
- [x] Fornecer resumo dos dados junto ao envio, estado “Pendente de confirmação” e feedback de erro; formulários responsivos e utilizáveis por teclado e celular.

## Base técnica, persistência de demonstração e API — parcialmente concluído
- [x] “quero um site com back end/ front, banco de dados integrado no back e API de se puder, tudo em angular ou react + typescript, java + spring boot postgree” — frontend React/TypeScript, backend Java/Spring Boot, API REST, migração SQL e persistência JPA em perfil H2 para demonstração, com perfil de produção preparado para PostgreSQL.
- [x] Validar no servidor o formato do telefone e impedir `wholeHouse=false`; usar `Idempotency-Key` para evitar duplicidade na repetição da mesma tentativa.
- [x] A configuração real do ambiente reflete que o banco gerenciado da plataforma é compatível com MySQL, não PostgreSQL; PostgreSQL de produção requer DSN e credenciais próprios, não fornecidos. O Preview usa H2 em memória, não envia notificações e não deve receber pedidos reais.
- [ ] Conectar credenciais de um PostgreSQL real, ativar o perfil `postgres` e validar a migração e a persistência em ambiente de produção.
- [x] “algo bem agradavel para o usuario ver e conseguir usar bem UI/UX” — interface Costa Minimal, responsiva, formulário validado e fluxo de solicitação com estado de sucesso.
