import { cp, mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const args = Bun.argv.slice(2);
const value = args[0] ?? "";
if (args.length !== 1 || !/^0*[1-9]\d*$/.test(value) || !Number.isSafeInteger(Number(value))) {
    console.error("Uso: bun run new-day <dia> (exemplo: bun run new-day 2)");
    process.exit(1);
}

const day = String(Number(value));
const folder = day.padStart(2, "0");
const root = resolve(import.meta.dir, "..");
const destination = resolve(root, "days", folder);

await mkdir(resolve(root, "days"), { recursive: true });
try {
    await mkdir(destination);
} catch (error) {
    if ((error as NodeJS.ErrnoException).code === "EEXIST") {
        console.error(`O dia ${folder} já existe. Nenhum arquivo foi alterado.`);
        process.exit(1);
    }
    throw error;
}

await cp(resolve(root, "template"), destination, { recursive: true, force: false });
const readme = Bun.file(resolve(destination, "README.md"));
await Bun.write(readme, (await readme.text()).replaceAll("DD", day));
console.log(`Dia ${folder} criado em days/${folder}, com as partes 1 e 2.`);
console.log(`Execute: cd days/${folder}`);
