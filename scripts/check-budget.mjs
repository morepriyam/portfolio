import { spawn } from "node:child_process";

const LIMIT_KB = 150;
const ROUTE_LINE = /^[┌├└]\s+(?:[○●ƒλ◐]\s+)?(\/\S*)\s.*?([\d.]+)\s*(kB|MB|B)\s*$/u;

function toKb(value, unit) {
  const n = Number(value);
  if (unit === "MB") return n * 1024;
  if (unit === "B") return n / 1024;
  return n;
}

const child = spawn("npx", ["next", "build", "--turbopack"], {
  env: process.env,
  stdio: ["inherit", "pipe", "inherit"],
});

let output = "";
child.stdout.on("data", (chunk) => {
  process.stdout.write(chunk);
  output += chunk.toString();
});

child.on("close", (code) => {
  if (code !== 0) {
    console.error(`\nnext build failed with exit code ${code}.`);
    process.exit(code ?? 1);
  }

  const routes = [];
  for (const raw of output.split("\n")) {
    const line = raw.replace(/\u001b\[[0-9;]*m/g, "").trimEnd();
    const match = ROUTE_LINE.exec(line);
    if (match) routes.push({ route: match[1], kb: toKb(match[2], match[3]) });
  }

  if (routes.length === 0) {
    console.error("\nBudget check: no routes found in the build output.");
    process.exit(1);
  }

  const over = routes.filter((r) => r.kb > LIMIT_KB);
  if (over.length > 0) {
    for (const r of over) console.error(`Over budget: ${r.route} loads ${r.kb.toFixed(1)} kB of JavaScript.`);
    process.exit(1);
  }

  const largest = Math.max(...routes.map((r) => r.kb));
  console.log(`\nBudget check: ${routes.length} routes, largest first load ${largest.toFixed(1)} kB, limit ${LIMIT_KB} kB.`);
});
