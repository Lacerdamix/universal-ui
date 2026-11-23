# Temas

Um tema é um arquivo CSS que sobrescreve variáveis `--uui-*` dentro de `[data-theme="<id>"]`. Ele muda aparência; nunca muda comportamento. Nenhuma identidade fica escrita dentro de componente.

## Situação de cada tema

| Tema                   | `data-theme`            | Situação                | Fonte da identidade                                                                                                                                      |
| ---------------------- | ----------------------- | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Universal Light / Dark | `universal` (ou nenhum) | Pronto                  | Neutro, definido nesta biblioteca                                                                                                                        |
| BN Institutional       | `bn`                    | Pronto (claro e escuro) | Manual da marca v1.0.0, em `~/Marca-Boas-Novas`                                                                                                          |
| Exemplo                | `exemplo`               | Pronto, **fictício**    | Só demonstra troca de identidade                                                                                                                         |
| BN Serve               | —                       | Aguardando identidade   | Há material em `~/GitHub/ServeBN` (`design/`, `brief-idv-mockup-app-voluntarios.md`); falta você indicar a paleta oficial                                |
| BN Core / BN Hub       | —                       | Aguardando identidade   | Não encontrei arquivo de identidade próprio                                                                                                              |
| BN Care                | —                       | Aguardando identidade   | Há pasta "BN Care · Identidade visual" em `~/GitHub/BN-Care`; falta confirmar que é a oficial                                                            |
| BN Store               | —                       | Aguardando identidade   | Não encontrei arquivo de identidade próprio                                                                                                              |
| Home Church            | —                       | Aguardando identidade   | Não encontrei arquivo de identidade próprio                                                                                                              |
| Vereda                 | —                       | Aguardando decisão      | Os logos oficiais em `~/Marca-Boas-Novas/vereda` usam azul (`#142655`, `#203A83`, `#4949D5`), mas o app atual usa o verde da BN. Preciso saber qual vale |

Nada foi inventado para os temas pendentes. Enquanto não existirem, esses sistemas podem usar `bn` (se seguem a marca da igreja) ou `universal`.

## Criar um tema

1. Copie `packages/ui/src/themes/_modelo.css` para `<id>.css` e troque `produto` pelo id.
2. Preencha só com valores da identidade oficial. O que ficar de fora herda do universal.
3. Preencha também o bloco `[data-mode="dark"]`.
4. No Storybook: acrescente o `@import` do tema em `packages/ui/src/styles/storybook.css` e o item no seletor de `packages/ui/.storybook/preview.tsx`.
5. Confira no Storybook, com o addon de acessibilidade, os pares de contraste: `primary-foreground` sobre `primary` (4,5:1), `muted-foreground` sobre `background` (4,5:1), `border-strong` sobre `background` (3:1).
6. `pnpm gen` (o tema entra nos `exports` do pacote e no registry).

## Sobre o tema BN

- Oficiais: Algodão `#F0EEE8`, Preto `#000000`, Verde `#1B7A3E`; Aktiv Grotesk Ex para títulos e Aktiv Grotesk para texto.
- Derivados, que não estão no manual: `surface`, `muted`, `accent` e `border` são misturas das cores oficiais. Cores de estado (sucesso, alerta, erro, info) são as universais.
- As fontes são pagas e **não** vêm no pacote. A aplicação carrega `~/Marca-Boas-Novas/web/tokens.css` (que traz os `@font-face`). Antes de publicar site aberto, confirme a licença de uso na web.
- No modo escuro, verde sobre preto dá 3,9:1, abaixo do mínimo para texto pequeno; por isso os links usam a cor do texto.

## Tema por região

Um trecho da página pode ter outro tema: ponha `data-theme` (e `data-mode`, se quiser) no contêiner. Popups em portal seguem o tema do `<html>`.
