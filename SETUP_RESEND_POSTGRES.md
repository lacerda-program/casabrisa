# Configurar PostgreSQL e emails transacionais

Atualizado em 7 de dezembro de 2026. Esta nota orienta a preparação do protótipo; não configura contas nem publica o site.

## Banco PostgreSQL

Para começar a testar, recomendo o **Neon Free**: é PostgreSQL gerenciado e aceita conexão padrão JDBC, compatível com o backend Java/Spring deste projeto. A documentação informa que o plano gratuito não exige cartão e oferece 100 horas de compute por projeto, 1 GB de armazenamento por projeto e 5 GB de transferência de saída por projeto. Ao ficar sem uso, o compute suspende após cinco minutos e volta a iniciar quando recebe uma consulta; isso pode acrescentar uma pequena espera à primeira conexão. O plano gratuito não inclui backups agendados e não deve ser tratado como suficiente, por si só, para operar reservas reais.[1] [2]

1. Crie uma conta em [Neon](https://neon.com/) e um projeto PostgreSQL.
2. Escolha uma região próxima à hospedagem do aplicativo quando chegar a hora de implantá-lo. Crie um banco e uma role/usuário para a aplicação.
3. No botão **Connect**, obtenha os detalhes da conexão. O Neon requer SSL/TLS. O perfil Spring existente neste repositório recebe a URL JDBC, o usuário e a senha nas variáveis `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME` e `SPRING_DATASOURCE_PASSWORD`.[3]
4. Não coloque a URL completa, usuário ou senha no Git nem os cole no chat. Quando chegar a etapa de configuração, os valores devem ser enviados somente pelo formulário protegido de secrets.

O Supabase também oferece PostgreSQL. No plano gratuito, a documentação lista 500 MB e pausa projetos com atividade baixa durante sete dias; o plano Pro não pausa por inatividade e inclui backups diários com retenção de sete dias. Para este backend, que usa PostgreSQL diretamente via Spring, Neon é a opção inicial mais simples; considere um plano pago e uma política de backup antes de aceitar pedidos reais.[4] [5]

## Resend e endereço remetente

O endereço `samuellacerda1018@gmail.com` será o **destinatário dos avisos ao anfitrião**. Ele não é, por si só, o remetente do sistema. Para envio pela API do Resend, é necessário possuir e verificar um domínio próprio. O Resend fornece registros DNS de SPF e DKIM; é recomendado configurar também DMARC. Se for verificado somente um subdomínio, o endereço remetente precisa pertencer a esse subdomínio. Por exemplo, com `avisos.seudominio.com.br` verificado, um remetente possível seria `reservas@avisos.seudominio.com.br`.[6] [7]

A chave da API Resend deve ficar como secret protegido do ambiente, nunca no código frontend, em arquivos versionados ou em mensagens de chat. A API usa essa chave na autenticação e exige um campo `from` válido para enviar.[8]

## Agenda de emails já aprovada

- Ao enviar uma solicitação, avisar imediatamente o anfitrião e o hóspede por email. O texto deve deixar claro que o pedido está pendente, não confirmado.
- Um dia antes do check-in, enviar ao anfitrião um lembrete de entrada, com os dados do hóspede, as datas e os horários estimados de chegada e saída.
- Um dia antes do check-out, enviar ao anfitrião um lembrete de saída, com os dados do hóspede e os horários previstos.
- Enviar ao hóspede um lembrete um dia antes do check-in às 09h e outro no dia do check-in às 08h, no fuso `America/Sao_Paulo`.

## O que continua pendente

O Preview ainda usa H2 em memória e os dados podem se perder quando a API reinicia. Emails e lembretes reais dependem de domínio/remetente verificado, chave Resend, banco persistente, configuração segura e implantação. O site não deve ser publicado sem nova autorização explícita.

O anfitrião confirmou que deseja lembretes de entrada e saída, ambos um dia antes. Ainda falta um endereço remetente em domínio próprio verificado. Você informou que ainda não possui domínio próprio nem PostgreSQL.

## Referências

[1]: https://neon.com/pricing "Neon Pricing Plans"
[2]: https://neon.com/docs/introduction/scale-to-zero "Neon Scale to Zero"
[3]: https://neon.com/docs/connect/connect-from-any-app "Neon: Connect from any application"
[4]: https://supabase.com/pricing "Supabase Pricing"
[5]: https://supabase.com/docs/guides/platform/free-project-pausing "Supabase Free Project Pausing"
[6]: https://resend.com/docs/dashboard/domains/add-a-domain "Resend: Add and verify a domain"
[7]: https://resend.com/docs/dashboard/domains/introduction "Resend: Verified Domains"
[8]: https://resend.com/docs/api-reference/emails/send-email "Resend: Send Email API"
