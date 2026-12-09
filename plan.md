# Plano — Casa Brisa

## Objetivo e escopo
Construir um protótipo navegável, responsivo e em português para receber solicitações de estadia numa casa de praia em Uruçuca/Ilhéus, Bahia. O caminho principal inclui datas de entrada e saída, número de hóspedes, preferência por um dos seis quartos, horários estimados de chegada e saída, dados de contato, revisão e envio da solicitação. A interface deve distinguir pedido de reserva de confirmação definitiva: a confirmação depende do anfitrião.

Não inventar informações dos cinco quartos cuja configuração não foi fornecida. Apresentar a capacidade total informada da casa (16 pessoas), a divisão (quatro quartos no piso superior e dois no térreo) e um único quarto descrito como conhecido: no térreo, com ar-condicionado, para até seis pessoas, uma cama de casal, um colchão de casal e um beliche. Para o restante, exibir que os detalhes serão confirmados pelo anfitrião.
Também apresentar como comodidades confirmadas: uma cozinha no térreo; dois banheiros, um em cada andar; uma sala com sofá e TV; uma área de estar com mesa; e garagem com espaço aproximado para quatro a cinco carros pequenos. Não inferir itens, equipamentos ou capacidade adicional além desses fatos.

## Implementação e integração
- **Frontend:** React + TypeScript + Vite, com layout adaptável a celular e desktop, formulários acessíveis, validação no cliente e comunicação relativa com `/api` para que o mesmo fluxo funcione no Preview sem URLs internas no navegador.
- **Backend:** Java 21 + Spring Boot, API REST com validação de datas, limites de hóspedes e dados de contato. `GET /api/rooms` fornece o inventário fiel às informações conhecidas; `POST /api/reservations` recebe e registra solicitações pendentes; `GET /api/health` fornece prontidão. As solicitações não representam reserva confirmada.
- **Persistência:** criar perfil `demo` com H2 para o Preview e perfil de produção preparado para PostgreSQL via variáveis externas (`SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD`), migração Flyway e driver JDBC. Não há credenciais PostgreSQL fornecidas. O banco gerenciado provisionado por esta plataforma é MySQL-compatible, não PostgreSQL; portanto, não o apresentar como PostgreSQL nem usá-lo inadvertidamente com o perfil de produção. No protótipo, a API e o modo H2 permitem exercitar o fluxo, mas dados do modo demo não são armazenamento durável. Para persistência real, conectar um PostgreSQL e ativar o perfil de produção.
- **API em desenvolvimento:** Vite encaminha `/api` ao serviço Spring Boot no mesmo ambiente; configurar serviço de Preview separado na porta de API e o frontend na porta principal 3000, se o runtime admitir os dois listeners.
- **Estrutura:** `src/` contém aplicação React, componentes e estilos; `public/` contém manifesto das rotas e imagem da costa usada apenas como fotografia ilustrativa (não afirmar que retrata a casa); `backend/src/main/java/` contém controladores, entidades, DTOs e regras; `backend/src/main/resources/` contém perfis e migrações; arquivos de configuração na raiz conectam execução e proxy.

## Design — Costa Minimal
- **Movimento:** editorial contemporâneo de hotelaria independente, com referências de design costeiro brasileiro, sem linguagem visual impessoal de rede hoteleira.
- **Princípios:** acolhimento residencial; fluxo de reserva evidente e curto; clareza sobre os dados ainda não confirmados; legibilidade e foco no celular.
- **Filosofia de cores:** azul profundo para confiança e mar; fundo de areia muito clara para descanso; coral suave em ações e pequenos destaques, sem sacrificar contraste.
- **Paradigma de layout:** cabeçalho compacto; hero horizontal com fotografia costeira ilustrativa e chamada; busca de estadia sobreposta/ancorada ao hero; sequência vertical editorial de quartos, detalhes e reserva, com uma coluna lateral fixa apenas em telas largas se não competir com o formulário.
- **Elementos de assinatura:** selo discreto “casa de praia”; pequenas linhas/curvas inspiradas no litoral; marcador cromático coral para quarto preferido e status da solicitação.
- **Interações:** datas e quantidade de hóspedes primeiro; seleção do quarto com confirmação visual; resumo sempre visível antes de enviar; erros junto ao campo e mensagem simples após envio; sem prometer confirmação ou disponibilidade instantânea.
- **Animação:** transições leves de 160–240 ms em hover/foco/seleção, entrada sutil do conteúdo, respeitar `prefers-reduced-motion`, sem parallax ou animações que atrasem a reserva.
- **Tipografia:** Manrope para títulos e corpo, com pesos 400/500/600/700; títulos de seção enxutos, corpo de leitura confortável, rótulos claros e preços não exibidos porque tarifas não foram informadas.
- **Essência da marca:** casa de praia baiana para famílias e pequenos grupos que preferem combinar a estadia diretamente com o anfitrião; personalidade: acolhedora, simples, transparente.
- **Voz:** próxima e direta, sem exageros ou promessa de que o anfitrião foi notificado. Exemplos: “Seu descanso começa com as datas.”; “Envie sua solicitação — ela fica pendente de confirmação.”
- **Logotipo:** símbolo linear original de uma janela/casa com uma onda curta formando a linha inferior, acompanhado pelo wordmark “Casa Brisa”; não usar fonte como se fosse um logotipo oficial existente.
- **Cor de marca:** azul petróleo `#245A73`; suporte de areia `#F6F3EC`, branco `#FFFFFF`, texto `#20313A`, coral `#E9967A`, borda `#E7E3DB`.

## Limites de produto
Tarifas, endereço exato, telefone/e-mail do estabelecimento, horário oficial de check-in/check-out, fotos reais da casa, comodidades gerais, capacidade dos cinco quartos restantes, política de cancelamento e confirmação automatizada não foram informados. Não criar esses fatos; deixar conteúdo fácil de atualizar. O formulário permite informar horários estimados, sem impor uma janela não fornecida. Não usar este protótipo para reservas reais antes de ativar banco persistente, painel operacional e canal de notificação.
