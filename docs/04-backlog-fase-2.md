# Backlog da fase 2 (backend)

Começa depois do layout aprovado.

## Reservas

- Supabase (Postgres) + Prisma.
- Tabelas: `units`, `reservations` (com status: pendente, confirmada, recusada, cancelada) e `blocked_slots`.
- Server Action para criar a reserva, com validação no servidor.
- Capacidade por horário e por unidade, pensando em reservas simultâneas.
- Confirmação para o cliente por WhatsApp ou e-mail.
- Painel com login para o restaurante ver, confirmar e bloquear horários.

## Avaliações do Google

- Places API (New), chamada no servidor, com cache diário; a chave fica em variável de ambiente.
- Mostrar só as de 4 e 5 estrelas e o link "ver todas no Google".
- Limite: a API devolve no máximo 5 avaliações por local.
- Exige conta de faturamento no Google Cloud (há cota gratuita).

## Mapa

- O embed já é gratuito e fica pronto na fase 1.
- A API JavaScript do Maps só entra se for preciso um mapa único com todas as unidades.

## Outros candidatos

- Cardápio editável pelo restaurante (CMS ou painel).
- Status "aberto agora" calculado no cliente.
- Versão em inglês.
