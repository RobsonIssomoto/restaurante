# CLAUDE.md

Orientações para o Claude Code neste repositório.

## Projeto

Template **genérico** de site para restaurantes (primeiro nicho do estúdio web; projeto irmão em `d:\Projetos\estudio`). Serve para qualquer restaurante: conteúdo de exemplo fictício e tudo configurável em `src/config/` e `src/content/`. Referências de estrutura: Fasano Baretto e D.O.M. Plano, decisões e fases em `docs/planejamento.md`: ler antes de começar.

## Como trabalhar

- Responder ao usuário em **pt-BR**.
- O usuário está no plano básico: **economizar tokens**. Sem subagentes desnecessários, leituras focadas, respostas diretas.
- Fotos e cardápios dos clientes: **pedir ao usuário** que envie os arquivos (anexo ou pasta local), em vez de baixar dos sites.
- Só frontend até o layout ser aprovado; backend (reservas, avaliações do Google) é a fase 2.
- Não publicar site que se passe por um restaurante real sem autorização: demo pública usa restaurante fictício; versões personalizadas ficam como prévia privada.
- Commitar só quando o usuário pedir; rodar `npm run check` antes.

## Git

Conventional Commits em pt-BR, no imperativo, **sem** a linha `Co-Authored-By`.
Tipos: `feat:` · `fix:` · `docs:` · `style:` · `refactor:` · `test:` · `chore:` · `ci:`.

Além do título, um corpo com **4 a 6 tópicos curtos e objetivos** do que mudou. Muitas alterações ou muitos arquivos: **dividir em vários commits** por assunto (docs, lib, conteúdo, componentes/páginas, testes).

```
feat: adiciona página de cardápio

- categorias com abas e âncoras
- carrossel de fotos por categoria
- selos de vegetariano e mais pedido
```

## Armadilhas conhecidas (vindas do projeto do estúdio)

- Next.js 16 tem mudanças grandes: ler o guia em `node_modules/next/dist/docs/` antes de usar uma API. Com `cacheComponents`, ler a data atual no prerender quebra o build.
- npm bug #4828: `npm install <pkg>` às vezes apaga o binário nativo do rolldown e tira `@rolldown/binding-*` do `package-lock.json` (quebra o `npm ci` no CI). Correção: apagar `node_modules` e `package-lock.json`, rodar `npm install` e conferir `@rolldown/binding-linux-x64-gnu` no lock.
- Vitest no Git Bash falha de forma intermitente ("failed to find the current suite"): o caminho vira `d:` minúsculo. Rodar pelo PowerShell; no CI não acontece.
- Pôr `.claude/` no `.prettierignore`: o Claude Code reescreve `settings.json` fora do padrão e quebra o `format:check` do CI.
- `gh` (GitHub CLI) não está instalado: o usuário cria o repositório remoto.
