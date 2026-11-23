---
name: usar
description: Use quando o dono pedir para um sistema dele passar a usar a biblioteca @lacerdamix/ui (universal-ui, "uui", "minha biblioteca de componentes"), para instalar ou atualizar a biblioteca num projeto, ou para listar quais telas de um sistema têm equivalente na biblioteca.
argument-hint: "[caminho do sistema, opcional]"
---

# Adotar @lacerdamix/ui num sistema

A biblioteca fica em `~/GitHub/universal-ui` (pacote em `packages/ui`) e não está publicada. As regras completas estão em `~/GitHub/universal-ui/CLAUDE.md`, na seção "Ao construir ou mudar interface em QUALQUER sistema do dono", e a distribuição em `~/GitHub/universal-ui/docs/REGISTRY.md`. Leia as duas antes de mexer.

O sistema alvo é `$ARGUMENTS`, ou o diretório atual se vier vazio.

## 1. Descobrir o stack

Ache o `package.json` do frontend e responda: é React? Tailwind v4, v3 ou nenhum? Qual gerenciador (`package-lock.json` é npm, `pnpm-lock.yaml` é pnpm, `yarn.lock` é yarn)? O deploy usa Docker?

**Não é React** (templates Django, htmx, etc.): pare. Não instale nada. Explique ao dono o que dá para aproveitar (os tokens `--uui-*` de `dist/tokens.css` e `dist/themes/bn.css`, e o `styles.css` compilado como referência visual) e pergunte como seguir.

## 2. Instalar

Na biblioteca, `pnpm build` (se faltar pnpm: `corepack enable pnpm`).

- **Padrão: tarball** (funciona em Docker e em outra máquina):
  `pnpm --filter @lacerdamix/ui pack --pack-destination <frontend>/vendor`
  e no `package.json` do sistema `"@lacerdamix/ui": "file:vendor/lacerdamix-ui-<versão>.tgz"`. O `.tgz` vai para o git do sistema.
- **Link** (`link:` apontando para `~/GitHub/universal-ui/packages/ui`): só para desenvolver biblioteca e sistema juntos. Quebra em Docker. Nunca faça commit disso.

Instale com o gerenciador do sistema.

## 3. CSS e tema

- Tailwind v4: no CSS global, depois de `@import "tailwindcss";`, `@import "@lacerdamix/ui/theme.css";` e `@import "@lacerdamix/ui/themes/bn.css";`.
- Sem Tailwind ou v3: no entry (`main.tsx`), `import "@lacerdamix/ui/styles.css"` e `import "@lacerdamix/ui/themes/bn.css"`.
- `data-theme` no `<html>` do `index.html` (`bn` para a Boas Novas). `data-mode` e `data-density` são opcionais.

## 4. Provar

Renderize um `Button` (`import { Button } from "@lacerdamix/ui"`) numa tela ou componente de teste, rode o build do sistema e confira que passa. Se puder, abra no navegador e veja o botão com o tema.

## 5. Listar candidatas, sem migrar

Leia `node_modules/@lacerdamix/ui/manifest.json` (`components[]`: `name`, `description`, `import`, `status`). Percorra as telas e componentes próprios do sistema e entregue ao dono uma tabela: tela ou componente atual → componente equivalente da biblioteca → observação. Pergunte quais trocar.

**Não troque nada sem o dono pedir.** Daqui em diante, toda tela nova do sistema usa a biblioteca.

## Regras

- Não sobrescreva cor de componente com CSS local. Ajuste de layout vai por `className`.
- Não reconstrua no sistema o que a biblioteca já tem.
- Peça que falte e serviria a outros sistemas: não construa no sistema. Anote e proponha acrescentar em `universal-ui`. Peça que só serve àquele sistema fica nele.
- Nenhuma regra de negócio vai para a biblioteca.
- Não faça commit sem o dono pedir.
