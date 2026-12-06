# Projeto novo: site de restaurante (primeiro nicho)

## Contexto

O site do estúdio está pronto por enquanto. O usuário quer começar o primeiro projeto de nicho, **restaurante**, usando a lista de ideias salva na memória (`ideias-proximo-projeto-restaurante`). Deve ser um projeto novo, separado do estúdio, com personalidade de restaurante.

**O produto é um template genérico com cara de restaurante**, com funcionalidades atrativas para qualquer casa (reserva/agendamento em destaque). Não é o site de um cliente específico.

Prospects (potenciais clientes, com sites desatualizados), ambos de **Atibaia**:

- **Seo Dito**: bar e restaurante com chapa e música ao vivo.
- **Inês Gastronomia**: pizza e pasta, **duas unidades**, citada no ranking 50 Top Pizza.

Referências de **estrutura** (não de conteúdo):

- [Fasano Baretto](https://fasano.com.br/gastronomia/baretto/): hero com foto grande, sub-navegação por âncoras (Menu, Galeria, Contato, Eventos), galeria, contato e reservas, horários e endereço.
- [D.O.M.](https://domrestaurante.com.br/): páginas Sobre, Chef, Cardápio, Eventos e Reservas; na home, o restaurante (selo Michelin), o chef, eventos, citação, endereço e horários e uma faixa escura de CTA "Reservar".
- Onde superamos as duas: cardápio em HTML (elas usam PDF ou página simples) e reserva por formulário (elas usam telefone, WhatsApp ou só um botão).
- Também citado antes: Banana Verde.

O que os sites dos prospects têm de fraco, e que vira nosso argumento de venda:

- cardápio em PDF ou em link externo;
- reserva só pelo WhatsApp;
- sem avaliações em texto;
- horários confusos;
- sem mapa embutido.

Fases:

1. Layout, com dados de exemplo.
2. Duas ou três funcionalidades com backend: **reservas**, **avaliações do Google** e **mapa por unidade**.

## Decisões

- **Repositório novo**, em `d:\Projetos\restaurante`. A stack é a mesma do estúdio: Next.js 16 (App Router), React 19, TypeScript, Tailwind v4, Vitest, Playwright, CI no GitHub Actions e deploy na Vercel. Copio do estúdio as configurações já resolvidas: prettier, eslint, vitest, playwright, workflow de CI, `CLAUDE.md` e as armadilhas conhecidas.
- **Template orientado a configuração.** Todo o conteúdo fica em `src/content/` e `src/config/restaurante.ts`: nome, cores, fontes, unidades, cardápio, fotos, horários e comodidades. Trocar de cliente é trocar esses arquivos.
- **Demo pública com um restaurante fictício.** As versões personalizadas para o Seo Dito e o Inês usam nome, logo e fotos reais, então ficam como prévia privada (local ou link `noindex`) só para mostrar ao dono. Não publico um site que se passe pelo restaurante real sem autorização.
- **Personalidade própria, diferente do estúdio:**
  - paleta quente (terracota, creme, verde-oliva ou vinho);
  - fonte serifada nos títulos, com cara de cardápio;
  - fotos grandes de pratos e ambientes;
  - a identidade final é definida com as fotos do cliente.
- **Arquivos do cliente:** o usuário salva localmente as fotos e os cardápios e me envia como anexo. Eu peço quando precisar e não fico baixando dos sites, para economizar tokens.

## Fase 1: layout (só frontend)

Páginas:

- **Início:**
  - topo com foto do prato ou do ambiente e botões "Reservar" e "Ver cardápio";
  - destaques da casa;
  - história curta;
  - carrossel de ambientes;
  - avaliações (dados de exemplo);
  - unidades, com mapa.
- **Cardápio:** página própria no lugar do PDF. Abas ou âncoras por categoria, com foto, descrição, preço e selos (vegetariano, picante, mais pedido). Cada categoria tem um carrossel de fotos dos pratos.
- **Unidades:** um card por unidade, pensado para as duas do Inês:
  - endereço, horários padronizados e telefone;
  - capacidade, estacionamento e acessibilidade;
  - mapa embutido (Google Maps Embed, sem custo) e botões "Como chegar" (Maps e Waze).
- **Reservas:** formulário com unidade, data, horário e número de pessoas. Na fase 1 ele envia uma mensagem pronta pelo WhatsApp. Grupos grandes ou eventos levam a um fluxo separado, "Eventos e grupos", com mais campos.
- **Sobre:** história, chef e prêmios. Segue a referência do Banana Verde.
- Header com "Reservar" fixo e WhatsApp flutuante, que já existe no estúdio e reaproveito.

Componentes a reaproveitar ou adaptar do estúdio (`d:\Projetos\estudio\src`):

- `lib/whatsapp.ts` (`whatsappLink`) e `lib/theme.ts`;
- `components/section.tsx`, `button-link.tsx`, `whatsapp-float.tsx`, `marquee.tsx`, `page-transition.tsx` e `footer.tsx`;
- a estrutura de tokens de `app/globals.css`.

Componente novo: carrossel com scroll-snap em CSS, sem biblioteca.

## Fase 2: backend (depois do layout aprovado)

- **Reservas:** Supabase (Postgres) + Prisma, como já previsto no backlog do estúdio.
  - Tabelas `units`, `reservations` (com status) e `blocked_slots`.
  - Server Actions do Next para criar a reserva.
  - Confirmação pelo WhatsApp ou por e-mail.
  - Painel simples, com login, para o restaurante ver e confirmar.
  - Regras de capacidade por horário, pensando em reservas múltiplas, preocupação que o usuário já levantou.
- **Avaliações do Google:** Places API (New), chamada no servidor com cache diário e chave guardada em variável de ambiente.
  - Mostrar só as de 4 e 5 estrelas, com link para "ver todas no Google".
  - Limitação: a API devolve no máximo 5 avaliações por local.
  - Exige conta de faturamento no Google Cloud (há uma cota gratuita).
- **Mapa:** o embed é gratuito e fica pronto na fase 1. A API JavaScript do Maps só entra se precisar de algo interativo, como um mapa único com as duas unidades.

## Primeiros passos ao aprovar

1. Criar `d:\Projetos\restaurante` com `create-next-app`, copiar as configurações e o `CLAUDE.md` adaptados e fazer o commit inicial.
2. Escrever `docs/` com visão, requisitos (as funcionalidades da lista), design system do template e backlog da fase 2.
3. Montar o layout com o restaurante fictício e dados de exemplo.
4. Pedir ao usuário as fotos e os cardápios do Inês e do Seo Dito para as prévias personalizadas.
5. Criar o repositório no GitHub e o projeto na Vercel. O usuário cria o repositório remoto, porque o `gh` não está instalado.

Também atualizo a memória `ideias-proximo-projeto-restaurante` com as decisões e os prospects.

## Verificação

- `npm run check` e `npm run e2e` no projeto novo.
- Prints em desktop e celular de cada página.
- Lighthouse ou PageSpeed (o usuário já conhece) para conferir velocidade e acessibilidade.
