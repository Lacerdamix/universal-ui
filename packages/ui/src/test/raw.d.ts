// Importação de arquivo como texto (`./arquivo.css?raw`), resolvida pelo Vite nos testes.
declare module "*?raw" {
  const conteudo: string;
  export default conteudo;
}
