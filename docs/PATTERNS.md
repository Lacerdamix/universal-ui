# Patterns

Pattern é uma composição de componentes para um problema recorrente, com dados de demonstração e callbacks substituíveis, sem endpoint acoplado.

## Situação

Nenhum pattern está empacotado como componente ainda. O que existe hoje são composições de referência que funcionam e podem ser copiadas:

| Pattern                                               | Onde ver funcionando                                                           | Componentes                                          |
| ----------------------------------------------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------- |
| Lista de registros com busca, seleção e ações em lote | `apps/demo/src/app.tsx` e a história `Tabelas/DataTable → SelecaoEAcoesEmLote` | DataTable, Button                                    |
| Lista de registros com dados do servidor              | História `Tabelas/DataTable → ModoServidor`                                    | DataTable (`manual`)                                 |
| Cadastro em modal com validação                       | `apps/demo/src/app.tsx`                                                        | Dialog, Field, Input, Button + React Hook Form + Zod |
| Formulário pequeno com validação                      | História `Formulários/Field → ComReactHookForm`                                | Field, Input, Button                                 |

A lista completa de patterns pedidos, com status, está na matriz de `docs/COMPONENTS.md` (categoria `patterns`).

## Como um pattern entra na biblioteca

1. Aparece pela segunda vez em sistemas diferentes. Na primeira vez, fica no sistema.
2. Vira uma pasta em `packages/ui/src/<nome>/` com `"category": "patterns"`, compondo componentes do núcleo (`uses` no `meta.json`).
3. Recebe dados e callbacks por props. Nada de `fetch`, rota ou permissão dentro.
4. Ganha história com dados de demonstração e teste do fluxo principal.

## Integração com dados externos (DataTable)

Modo cliente: passe o array inteiro; a tabela busca, ordena e pagina.

Modo servidor: `manual` + `rowCount`. A tabela só mostra `data` e avisa por `onSearchChange`, `onSortingChange` e `onPaginationChange`. Ponha esses três estados na chave da sua consulta (TanStack Query, SWR ou `useEffect`) e devolva a página pronta. A autorização continua no backend.
