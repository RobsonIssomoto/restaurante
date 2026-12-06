# Design system do template

Tokens em `src/app/globals.css`, em duas camadas, como no estúdio: **primitivos** (tons nomeados) e **semânticos** (o que os componentes usam). Para trocar a identidade de um cliente, mude os primitivos e as fontes em `src/app/layout.tsx`.

## Cores (demo)

| Semântico          | Primitivo | Uso                                          |
| ------------------ | --------- | -------------------------------------------- |
| `background`       | creme     | fundo das páginas                            |
| `foreground`       | grafite   | texto                                        |
| `card` / `muted`   | areia     | cards e seções alternadas                    |
| `primary`          | terracota | botões principais ("Reservar"), links, selos |
| `accent`           | oliva     | detalhes, selo vegetariano                   |
| `wine`             | vinho     | faixa escura de CTA, rodapé                  |
| `muted-foreground` | cinza     | textos secundários                           |
| `whatsapp`         | verde     | só o ícone e o botão flutuante               |

## Tipografia

- Títulos: **Fraunces** (serifada, com cara de cardápio).
- Texto: **Source Sans 3**.
- Rótulos pequenos ("eyebrow"): caixa alta, espaçados.

## Componentes

`Section`, `Eyebrow`, `ButtonLink`, `Photo` (foto ou placeholder), `Carousel`, `AnchorNav`, `MenuItem`, `ReviewCard`, `UnitCard`, `MapEmbed`, `HoursList`, `CtaBand`, `ReservationForm`, `EventForm`, `Header`, `Footer`, `WhatsAppFloat`.

## Princípios

- Fotos grandes e muito respiro; um CTA principal por tela.
- Contraste AA em todas as combinações.
- Animações curtas e desligadas com `prefers-reduced-motion`.
