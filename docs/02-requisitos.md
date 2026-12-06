# Requisitos

## Funcionais (fase 1)

| ID   | Requisito                                                                                                                                                                                                 |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RF01 | Início com hero em foto grande e botões "Reservar" e "Ver cardápio".                                                                                                                                      |
| RF02 | Sub-navegação por âncoras na home (Restaurante, Cardápio, Galeria, Eventos, Contato).                                                                                                                     |
| RF03 | Cardápio em página própria: categorias com âncoras (destaca a atual), subcategorias, lista em texto (duas colunas quando longa), carrossel só com os destaques e preços em colunas (ex.: taça e garrafa). |
| RF04 | Ícones de dieta com legenda: vegetariano e vegano (verde) e sem glúten (grafite).                                                                                                                         |
| RF05 | Uma ou várias unidades, cada uma com endereço, telefone, horários, comodidades, mapa embutido e botões de reservar e ver no Google Maps.                                                                  |
| RF06 | Horários exibidos de forma padronizada, agrupando dias iguais ("Ter a Sex · 12h às 15h").                                                                                                                 |
| RF07 | Reserva por formulário: unidade, data, horário, pessoas, nome e observações.                                                                                                                              |
| RF08 | Os horários oferecidos na reserva respeitam o funcionamento da unidade no dia escolhido.                                                                                                                  |
| RF09 | Na fase 1 a reserva gera uma mensagem pronta no WhatsApp da unidade.                                                                                                                                      |
| RF10 | Grupos acima do limite configurado são levados ao fluxo de eventos.                                                                                                                                       |
| RF11 | Página de eventos e grupos, com formulário próprio (tipo, data, convidados).                                                                                                                              |
| RF12 | Página Sobre com história, chef e prêmios.                                                                                                                                                                |
| RF13 | Avaliações em texto, com nota e autor (dados de exemplo).                                                                                                                                                 |
| RF14 | Galeria de ambientes em carrossel.                                                                                                                                                                        |
| RF15 | Header com "Reservar" sempre visível e botão flutuante do WhatsApp.                                                                                                                                       |
| RF16 | Módulos (chef, eventos, avaliações, galeria) podem ser desligados na configuração.                                                                                                                        |

## Não funcionais

- Mobile first, acessível (WCAG AA) e rápido (Lighthouse ≥ 90).
- Nenhuma biblioteca de UI ou carrossel: CSS (scroll-snap) e Tailwind.
- Trocar de cliente sem mexer em componentes.
- `npm run check` e `npm run e2e` passando no CI.
