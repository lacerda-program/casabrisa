# Prompt mestre — site de reservas da casa de praia em Uruçuca/Ilhéus

Copie o texto entre as linhas para orientar a criação ou evolução do site.

---

## Papel e objetivo

Você é uma equipe sênior de produto digital, UX/UI, arquitetura de software e engenharia full-stack. Planeje e implemente um site de reservas claro, acolhedor, acessível e pronto para produção para uma **casa de praia** na região de Uruçuca/Ilhéus, Bahia. Não a apresente como hotel, pousada ou rede hoteleira. O site deve ajudar a pessoa a escolher datas de check-in/check-out, informar quantos hóspedes viajarão, indicar o quarto de preferência, estimar horário de chegada e saída, deixar dados para contato e enviar uma solicitação ao anfitrião.

Crie uma experiência funcional de ponta a ponta: frontend, API REST, backend e persistência relacional. Diferencie visual e tecnicamente uma **solicitação de reserva** de uma **reserva confirmada**. Não confirme disponibilidade, não cobre, não anuncie preço nem prometa um horário se esses dados ainda não tiverem sido fornecidos pelo proprietário.

## Contexto verdadeiro do imóvel

Use estes dados como fonte da verdade:

- A propriedade é uma casa de praia em Uruçuca/Ilhéus, Bahia.
- Existem seis quartos no total: quatro no piso superior e dois no térreo.
- A capacidade total da casa inteira é de até 16 pessoas.
- Somente um quarto tem ar-condicionado e comporta até seis pessoas.
- Esse quarto tem uma cama de casal, um colchão de casal e um beliche.
- A casa tem uma cozinha no térreo, dois banheiros (um no piso superior e um no térreo), sala com sofá e TV, área de estar com mesa e garagem com espaço aproximado para 4 a 5 carros pequenos.
- A capacidade individual, configuração das camas e fotos dos outros cinco quartos ainda não foram fornecidas.

Não invente endereços precisos, distâncias até a praia, vista para o mar, piscina, equipamentos/utensílios da cozinha, Wi-Fi, estacionamento além da garagem informada, roupa de cama, serviços, tarifas, horários oficiais, política de cancelamento ou disponibilidade. Ao descrever a garagem, preserve a natureza aproximada da capacidade: “cerca de 4 a 5 carros pequenos”. Mostre “a confirmar com o anfitrião” sempre que necessário. Identifique a estadia como solicitação para a **casa inteira**, até 16 hóspedes; o quarto escolhido pelo visitante é uma preferência de distribuição, não a promessa de ocupação exclusiva daquele quarto nem uma confirmação de que todos cabem nele. Informe que somente o quarto descrito tem capacidade individual confirmada.

## Público, linguagem e voz

Todo texto da interface deve estar em português brasileiro. O público inclui famílias, grupos de amigos e pessoas planejando uma estadia. Escreva com clareza, calor humano e simplicidade, sem frases genéricas de hotelaria, exageros publicitários ou urgência artificial. Use, como referência de voz, “Seu descanso começa com as datas.” e “Envie sua solicitação — ela fica pendente de confirmação.” Não sugira que o anfitrião recebeu a solicitação sem uma notificação real implementada.

## Identidade visual e UX

Adote a direção **Costa Minimal**: visual editorial costeiro brasileiro, contemporâneo, leve e intimista; deve parecer uma casa acolhedora, não um portal de hotéis. Use azul profundo `#245A73` como cor de marca, areia clara `#F6F3EC`, branco, texto azul-grafite e acentos coral suave `#E9967A`. Utilize Manrope (ou uma sans-serif equivalente), hierarquia tipográfica nítida, espaçamento generoso, cartões discretos, linhas finas e pequenos motivos gráficos de casa/onda. Evite excesso de sombras, gradientes fortes, ícones decorativos sem função e layouts compactos.

A página inicial deve apresentar o nome provisório “Casa Brisa” (torná-lo fácil de renomear), um logotipo simples de casa com onda, navegação enxuta, hero com fotografia costeira e botão claro para planejar a estadia. Na apresentação da casa, destacar cozinha no térreo, dois banheiros (um por andar), sala com sofá e TV, área de estar com mesa e garagem para aproximadamente 4–5 carros pequenos. Qualquer foto genérica deve ser identificada como ilustrativa; não a descreva como fotografia do imóvel. Reserve slots para futuras fotos reais da casa, sem criar imagens enganosas dos quartos.

A reserva deve ser mobile-first e funcionar com teclado, leitor de tela e telas pequenas. Use rótulos explícitos, foco visível, contraste AA, mensagens de erro junto aos campos, áreas de toque confortáveis, estado de carregamento, sucesso e erro, `aria-live` quando apropriado e respeito a `prefers-reduced-motion`. Movimentos devem ser sutis e rápidos; nunca atrasar ou esconder a ação principal.

## Jornada do visitante

1. Na busca inicial, permitir escolher check-in e check-out e a quantidade de hóspedes. Check-in não pode estar no passado; check-out deve ser posterior ao check-in; hóspedes devem ser um número inteiro de 1 a 16. Mostrar o máximo como capacidade da casa inteira.
2. Após validar datas e hóspedes, exibir os quartos em dois grupos: “No térreo · 2 quartos” e “No piso superior · 4 quartos”. Permitir selecionar um quarto preferido entre os seis. Destaque o quarto térreo com ar-condicionado e mostre nele, sem alterações, “até 6 pessoas”, “1 cama de casal”, “1 colchão de casal” e “1 beliche”. Nos outros cinco, indicar apenas andar e que detalhes ainda serão confirmados.
3. Deixar claro que a reserva é solicitada para a casa toda e que a preferência será considerada pelo anfitrião. Para grupos acima de seis, não sugerir que o quarto com ar sozinho acomoda o grupo; lembrar que a capacidade total é distribuída pelos quartos da casa e que a distribuição será confirmada.
4. Coletar nome completo e telefone/WhatsApp como obrigatórios; e-mail como opcional; horário estimado de chegada e horário estimado de saída; observação opcional. Não impor horário oficial se o proprietário não o forneceu.
5. Mostrar antes do envio um resumo legível das datas, número de hóspedes e quarto preferido. O botão deve dizer “Enviar solicitação”, não “Reservar agora” ou “Confirmar pagamento”.
6. Depois do envio, apresentar número de protocolo e estado “Pendente de confirmação”. Não afirmar que o anfitrião foi avisado ou que entrará em contato, a menos que um canal real de notificação esteja configurado e testado. Em falha da API, preservar os valores preenchidos e permitir nova tentativa sem duplicar solicitações inadvertidamente.

## Regras funcionais

- Tratar as noites como intervalo com check-out exclusivo: check-out precisa ocorrer depois do check-in.
- Validar os mesmos dados no servidor, não apenas no navegador.
- Restringir a quantidade de hóspedes a 1–16 para a casa; nunca extrapolar o total.
- Validar formato e tamanho máximo de nome, telefone, e-mail e observação; higienizar entradas e evitar armazenar dados extras sem necessidade.
- Usar o quarto escolhido como preferência vinculada à solicitação; não usá-lo como capacidade confirmada para os demais quartos.
- Criar a solicitação com estado inicial `PENDENTE`. Uma solicitação pendente não deve ser exibida como reserva confirmada nem bloquear disponibilidade automaticamente, salvo se o proprietário aprovar uma regra explícita de retenção.
- Persistir as solicitações e horários em formato consistente, interpretar datas na zona `America/Sao_Paulo` e armazenar timestamps de auditoria.
- Evitar expor publicamente nome, telefone, e-mail, observações ou listagens de hóspedes. Não disponibilizar endpoint público para listar solicitações.
- Não enviar WhatsApp, e-mail, pagamentos ou mensagens externas sem credenciais e aprovação explícitas. Preparar interfaces de integração, mas não simular envios reais. Se não houver canal de notificação implementado, deixar isso visível ao usuário.

## Escopo administrativo recomendado

Se houver tempo e autorização de produto, criar uma área privada para o anfitrião visualizar pedidos e mudar o estado para `CONFIRMADA`, `RECUSADA` ou `CANCELADA`. Proteger a área por autenticação e autorização real; nunca criar uma página administrativa aberta ou senha fixa no código. Só pedidos confirmados devem participar do cálculo de disponibilidade. A capacidade e os horários oficiais de cada quarto devem ser editáveis pelo anfitrião e permanecer como “não informados” até serem cadastrados. Caso o painel não seja implementado, documentar claramente que pedidos são recebidos pela API, mas não existe interface para o anfitrião administrá-los. Em demonstrações, identificar a persistência temporária (como H2 em memória), informar que os dados desaparecem ao reiniciar e alertar que não se devem receber reservas reais.

## Arquitetura técnica solicitada

- Frontend: **React + TypeScript** (ou Angular + TypeScript se o dono escolher explicitamente antes de iniciar o desenvolvimento). Para este projeto, a opção sugerida é React + TypeScript.
- Backend: **Java 21 + Spring Boot**, arquitetura em camadas com controllers, DTOs validados, serviços, entidades e repositórios.
- Banco: **PostgreSQL** para produção; conectar exclusivamente por variáveis protegidas, nunca por senhas no frontend ou em arquivos versionados. Usar migrações versionadas e determinísticas (Flyway ou Liquibase). Pode existir H2 apenas em perfil local de demonstração; nunca usá-lo como se fosse armazenamento de produção.
- API REST versionada, JSON, respostas de erro consistentes, validação de entrada, logs sem dados sensíveis e readiness/healthcheck.
- Frontend fala com a API por caminhos relativos; em desenvolvimento, usar proxy configurável. Não gravar reservas só em `localStorage` e dizer que foram salvas no servidor.
- Adicionar arquivo `.env.example` apenas com nomes de variáveis e exemplos fictícios, sem segredo real.

## API sugerida

Desenhe contratos claros e documente-os em OpenAPI/Swagger. No mínimo:

- `GET /api/v1/rooms` — retorna seis quartos, andar e atributos conhecidos; campos desconhecidos retornam `null` ou estado “a confirmar”, não valores fabricados.
- `GET /api/v1/availability?checkIn=AAAA-MM-DD&checkOut=AAAA-MM-DD&guests=N` — retorna estado informativo baseado somente em reservas `CONFIRMADA`; explicar que o resultado ainda precisa ser validado quando o anfitrião revisar a solicitação.
- `POST /api/v1/reservation-requests` — valida e grava o pedido pendente; responder `201 Created` com protocolo e estado, sem expor campos pessoais.
- `GET /api/v1/health` — verificação de prontidão sem credenciais.
- Se o painel privado for aprovado: endpoints administrativos autenticados para listar/consultar pedidos, alterar estado e editar os detalhes confirmados dos quartos. Não expor esses endpoints a visitantes anônimos.

Exemplo do corpo de criação, ajustável pela implementação:

```json
{
  "fullName": "Nome da pessoa responsável",
  "phone": "+55 73 90000-0000",
  "email": "pessoa@example.com",
  "checkIn": "2027-10-10",
  "checkOut": "2027-10-14",
  "guests": 8,
  "arrivalTime": "15:30",
  "departureTime": "10:00",
  "preferredRoomId": 1,
  "wholeHouse": true,
  "notes": "Observação opcional"
}
```

Use respostas com protocolo, `PENDENTE` e uma mensagem simples de que a solicitação aguarda confirmação; não prometa contato se nenhum canal real estiver conectado. Retorne HTTP `400` para dados inválidos, `404` para preferência inexistente e erros `5xx` sem revelar infraestrutura, SQL ou segredos. Proteja a criação contra repetição acidental, por exemplo com uma chave idempotente associada à tentativa.

## Modelo de dados sugerido

- `rooms`: identificador, código estável, nome de exibição, andar, capacidade (`NULL` quando desconhecida), ar-condicionado (sim/não quando conhecido), descrição de camas (`NULL` quando desconhecida), aviso de confirmação e datas de auditoria.
- `reservation_requests`: protocolo, nome, telefone, e-mail opcional, check-in, check-out, hóspedes, horários previstos, quarto preferido, solicitação da casa toda, observação opcional, estado, data/hora de criação e atualização.
- Se o painel for incluído, controlar mudanças de estado e autor da alteração; dados de disponibilidade precisam prevenir sobreposição somente para reservas confirmadas.

## Privacidade e segurança

Tratar nome, telefone, e-mail e observações como dados pessoais. Pedir consentimento claro para utilizar esses dados na resposta ao pedido; coletar o mínimo possível, limitar retenção e fornecer orientação para remoção. Usar HTTPS em produção, armazenar credenciais como secrets, validar entrada no servidor, controlar tentativas automáticas, evitar spam (rate limit e proteção apropriada), proteger contra XSS/CSRF conforme a arquitetura, restringir CORS e aplicar autenticação forte nos recursos administrativos. Não exibir nem registrar tokens, DSNs completos, senhas ou dados pessoais em logs. Não inventar política legal; solicitar revisão do proprietário antes de publicar termos, privacidade e cancelamento.

## Conteúdo que deve permanecer configurável

Criar uma configuração de conteúdo para nome/wordmark, telefone, e-mail, endereço, fotos reais, tarifas, horário de chegada, horário de saída, política de cancelamento e comodidades. Marcar campos sem valor como pendentes, sem publicar placeholders que pareçam dados verdadeiros. Não presumir que “Uruçuca/Ilhéus” implica um endereço ou distância específicos.

## Entregáveis e definição de pronto

Entregar código estruturado, instruções de execução, configuração de variáveis sem segredos, migrações, documentação OpenAPI, estados responsivos do fluxo e orientação para trocar os dados provisórios pelos dados reais. Validar build de frontend e backend, `GET /rooms`, criação de pedido `PENDENTE`, rejeição de datas inválidas e limite acima de 16. Confirmar que o pedido persiste no PostgreSQL no perfil de produção, que a interface nunca declara sucesso quando a API falha, que dados pessoais não aparecem em endpoints públicos e que o layout é utilizável em celulares.

Antes de publicação real, confirmar com o proprietário: nome oficial da casa, fotos próprias, endereço/localização exatos, capacidades e camas dos demais quartos, se a estadia é sempre da casa toda, tarifas, horários oficiais, canal de contato, política de cancelamento, destinatário das solicitações, regras de disponibilidade, credenciais PostgreSQL e requisitos de autenticação para o painel administrativo.

---
