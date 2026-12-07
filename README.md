# Advent of Code 2026

Desafios organizados por dia, com espaço para as partes 1 e 2.

```text
days/
  01/
    part1.ts       # Solução da parte 1
    part2.ts       # Solução da parte 2
    example.txt
    01.txt         # Input original
template/
  README.md        # Checklist do novo dia
  part1.ts         # Vazio: parte 1
  part2.ts         # Vazio: parte 2
  input.txt        # Input pessoal
  example.txt      # Exemplo do enunciado
```

## Preparação

```sh
bun install
```

## Dia 1

[Enunciado](https://adventofcode.com/2026/day/1).

Execute dentro da pasta do dia, pois o código original lê `01.txt` pelo diretório atual:

```sh
cd days/01
bun part1.ts
bun part2.ts
```

Os cálculos originais foram separados: cada arquivo imprime apenas o resultado da sua parte. O arquivo `example.txt` contém a lista do exemplo do enunciado. As soluções continuam lendo `01.txt`.

## Novo dia

Na raiz, gere o dia a partir do modelo:

```sh
bun run new-day 2
```

O comando cria `days/02`, atualiza o número do dia no README e preserva pastas existentes. Também aceita `02`.

Preencha o input, o exemplo e os arquivos de solução. Os arquivos `.ts` do modelo estão vazios.

```sh
cd days/02
bun part1.ts
bun part2.ts
```

Execute dentro da pasta do dia para usar caminhos relativos como `input.txt` nas soluções. Cada parte tem seu arquivo e ambas podem ler o mesmo input. Salve o exemplo do enunciado em `example.txt`.

A parte 2 é desbloqueada ao concluir a parte 1 no site do Advent of Code.

## Verificação de tipos

Na raiz:

```sh
bun run typecheck
```
