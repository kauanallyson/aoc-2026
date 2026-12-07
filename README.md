# Advent of Code 2026

Baseado no [template de matijaoe](https://github.com/matijaoe/advent-of-code), com Bun, TypeScript, Biome e medição de tempo por parte.

## Preparação

```sh
bun install
```

Para baixar inputs automaticamente, copie `.env.example` para `.env` e preencha `SESSION` com o cookie de sessão do Advent of Code. O ano deste projeto é `2026`. Sem uma sessão válida, o setup cria um input vazio para preenchimento manual.

## Executar um dia

Execute na raiz do projeto:

```sh
bun day 1
bun day 1 --dev
```

O modo `--dev` mantém as saídas anteriores no terminal. Cada dia exporta `part1` e `part2`, que retornam suas respostas.

```text
src/
  day-01/
    index.ts       # Soluções das duas partes
    input.txt      # Input pessoal preservado
    example.txt    # Exemplo preservado
  models/          # Tipos dos dias
  scripts/         # Setup, execução e download do input
  utils/           # Leitura, parsing e utilitários compartilhados
```

## Novo dia

```sh
bun setup 2
```

O comando cria `src/day-02/index.ts` e `input.txt`, sem sobrescrever dias existentes. A parte 1 já vem com `readInput` e `parseLines`; adicione a função exportada `part2` quando for resolver a segunda parte.

```ts
import { parseLines, readInput } from "../utils/io";

const input = await readInput("day-02");

export const part1 = () => {
    const lines = parseLines(input);
    return lines.length;
};

export const part2 = () => {
    // Sua solução
};
```

## Verificação

```sh
bun run typecheck
bun run lint
bun run format
```
