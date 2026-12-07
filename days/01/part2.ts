import { readFileSync } from "fs";

function readInput(filename: string): string {
    try {
        return readFileSync(filename, "utf-8");
    } catch (err) {
        console.error(err);
        return "";
    }
}

function dayOne() {
    const input = readInput("01.txt");
    const idFreqs = new Map<string, number>();
    const lines = input?.split(/\r?\n/);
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
    const res2 = bottom3.reduce((acc, curr) => acc * parseInt(curr[0]), 1);
    console.log(res2);
}

dayOne();
