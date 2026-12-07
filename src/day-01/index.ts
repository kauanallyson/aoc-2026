import { parseLines, readInput } from "../utils/io";

const input = await readInput("day-01");

export const part1 = () => {
    const lines = parseLines(input);
    const idFreqs = new Map<string, number>();
    for (const line of lines) {
        if (!idFreqs.has(line)) {
            idFreqs.set(line, 1);
            continue;
        }
        const val = idFreqs.get(line) ?? 0;
        idFreqs.set(line, val + 1);
    }
    // https://dev.to/askyt/how-to-sort-a-map-in-javascript-324a
    const top3 = Array.from(idFreqs)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3);
    const res1 = top3.reduce(
        (acc, curr) => acc * Number.parseInt(curr[0], 10),
        1,
    );
    return res1;
};

export const part2 = () => {
    const lines = parseLines(input);
    const idFreqs = new Map<string, number>();
    for (const line of lines) {
        if (!idFreqs.has(line)) {
            idFreqs.set(line, 1);
            continue;
        }
        const val = idFreqs.get(line) ?? 0;
        idFreqs.set(line, val + 1);
    }
    // https://dev.to/askyt/how-to-sort-a-map-in-javascript-324a
    const bottom3 = Array.from(idFreqs)
        .sort((a, b) => a[1] - b[1])
        .slice(0, 3);
    const res2 = bottom3.reduce(
        (acc, curr) => acc * Number.parseInt(curr[0], 10),
        1,
    );
    return res2;
};
