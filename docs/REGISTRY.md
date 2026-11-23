# Distribuição: pacote ou registry

Há duas formas de um sistema receber os componentes. Escolha por sistema.

|                        | A. Pacote `@lacerdamix/ui`                          | B. Registry (código copiado)                                                                        |
| ---------------------- | --------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| O que chega no projeto | Dependência em `node_modules`                       | Arquivos `.tsx` e `.css` em `src/components/uui/`                                                   |
| Atualização            | Sobe a versão e recebe tudo                         | **Não se propaga.** Cada cópia é do projeto a partir dali                                           |
| Customização           | Por tema, `className` e props                       | Livre: o código é seu                                                                               |
| Use quando             | O sistema deve seguir a biblioteca. **É o padrão.** | Precisa mexer no componente de um jeito que não cabe em tema ou prop, ou é um protótipo descartável |

Na dúvida, pacote. Se uma customização local se repetir em dois sistemas, ela deve voltar para a biblioteca como variante.

## A. Pacote

O pacote ainda **não está publicado** em nenhum registro. Enquanto isso há dois caminhos que funcionam hoje.

### A1. Tarball versionado dentro do sistema (funciona em Docker e em deploy, sem token)

Na biblioteca:

```bash
pnpm build
```

```bash
pnpm --filter @lacerdamix/ui pack --pack-destination /caminho/do/sistema/frontend/vendor
```

No sistema, em `package.json`:

```json
"@lacerdamix/ui": "file:vendor/lacerdamix-ui-0.1.0.tgz"
```

O `.tgz` vai para o git do sistema. Para atualizar, gere o tarball novo, troque o nome no `package.json` e instale.

### A2. Link local (só para desenvolver a biblioteca e o sistema ao mesmo tempo)

```json
"@lacerdamix/ui": "link:../../universal-ui/packages/ui"
```

Não funciona em Docker nem em outra máquina. Não faça commit disso.

### A3. Registro npm privado (quando quiser atualização por número de versão)

O nome `@lacerdamix/ui` já está no formato do GitHub Packages. Faltam três coisas que dependem de você: criar o repositório remoto, configurar um token de leitura de pacotes em cada sistema e no deploy, e rodar a publicação (`pnpm changeset version` e `pnpm publish`). Nada disso foi feito.

### Usar

App com **Tailwind v4** (o Tailwind do app gera as classes dos componentes):

```css
/* CSS global do app */
@import "tailwindcss";
@import "@lacerdamix/ui/theme.css";
@import "@lacerdamix/ui/themes/bn.css"; /* o tema do produto */
```

App **sem Tailwind ou com Tailwind v3** (CSS já compilado):

```tsx
import "@lacerdamix/ui/styles.css";
import "@lacerdamix/ui/themes/bn.css";
```

Nos dois casos:

```tsx
import { Button } from "@lacerdamix/ui"; // ou "@lacerdamix/ui/button"
```

O `styles.css` não traz o reset do Tailwind nem usa `@layer`, para não mexer no resto do app. Num app com v3, as classes da biblioteca têm prefixo `uui` nas cores e na densidade e não colidem com as do app; as utilitárias genéricas (`flex`, `gap-2`) têm o mesmo efeito nas duas versões.

## B. Registry

Compatível com a CLI do shadcn. **Exige Tailwind v4 no projeto**: o código copiado usa classes Tailwind, e é o Tailwind do projeto que as gera. Projeto com v3 ou sem Tailwind usa o pacote (`styles.css`).

### Gerar e servir

```bash
pnpm registry:build
```

Gera `registry/r/<item>.json`. Para servir na sua máquina:

```bash
pnpm registry:serve
```

Fica em `http://127.0.0.1:4873`, visível só nesta máquina. **Não publique o registry em serviço público:** os componentes são privados.

### No sistema consumidor

`components.json` na raiz do frontend (se o projeto já usa shadcn, só acrescente `registries`):

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": false,
  "tsx": true,
  "tailwind": { "config": "", "css": "src/index.css", "baseColor": "neutral", "cssVariables": true },
  "aliases": { "components": "@/components", "utils": "@/lib/utils", "ui": "@/components/ui", "lib": "@/lib", "hooks": "@/hooks" },
  "registries": { "@uui": "http://127.0.0.1:4873/{name}.json" }
}
```

```bash
pnpm dlx shadcn@4.23.0 add @uui/button
```

O que acontece: a CLI resolve as dependências do item (`@uui/tokens` e os componentes que ele usa), instala os pacotes npm necessários (`@base-ui/react`, `class-variance-authority`, `clsx`, `tailwind-merge`...) e cria os arquivos em `src/components/uui/`, com o mesmo layout da biblioteca, de modo que os imports relativos entre eles continuam valendo. Depois, uma vez, no CSS global do app:

```css
@import "tailwindcss";
@import "./components/uui/styles/tokens.css";
@import "./components/uui/styles/theme.css";
@import "./components/uui/themes/bn.css";
```

Ajuste os caminhos à pasta do seu CSS global. Como os arquivos copiados ficam dentro de `src/`, o Tailwind do app já os enxerga. Componente com CSS de exceção (o toast, por exemplo) avisa no fim da instalação qual arquivo importar.

### Verificações de integridade

- `pnpm gen --check` falha se `registry.json` estiver desatualizado em relação aos componentes, ou se um componente `estavel` não tiver código, CSS, história e teste.
- Cada item declara dependências npm (`dependencies`) e internas (`registryDependencies`), geradas do `meta.json`.
- O registry é versionado junto com o repositório: o commit é a versão.

### Limites

- Código copiado não recebe correção nem melhoria automaticamente. Anote no sistema de qual commit da biblioteca veio.
- Hospedagem privada fora da sua máquina (para outra pessoa ou para CI) ainda não existe. A CLI aceita URL com cabeçalho de autenticação em `registries`; fica para quando houver essa necessidade.

## Versionamento

- Semver. `pnpm changeset` registra cada mudança; `pnpm changeset version` calcula o número e escreve o `CHANGELOG.md`.
- Quebra de API é `major` e o changeset traz a nota de migração.
- Nenhum sistema é atualizado automaticamente. Cada um sobe de versão quando for mexido, lendo o changelog.
- Componente a remover passa antes por `depreciado` por pelo menos uma versão `minor`.
