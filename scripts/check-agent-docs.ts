// Fails when AGENTS.md or a recipe cites a path or a script that does not exist.
import { existsSync, readdirSync, readFileSync } from "node:fs";

const PATH = /^[@\w.\-/[\]()]+\.(tsx?|md|json|pkl|yml|css)$|^[\w.\-/]+\/$/;
const SCRIPT = /^bun (?:run )?([a-z][\w:-]*)/;
const RECIPES = "docs/agents/recipes";

const scripts = JSON.parse(readFileSync("package.json", "utf8")).scripts;
const docs = ["AGENTS.md", ...readdirSync(RECIPES).map((file) => `${RECIPES}/${file}`)];

const problems = docs.flatMap((doc) =>
  [...readFileSync(doc, "utf8").matchAll(/`([^`\n]+)`/g)].flatMap(([, ref = ""]) => {
    const script = SCRIPT.exec(ref)?.[1];
    if (script) return script in scripts ? [] : [`${doc}: unknown script \`${ref}\``];
    // Only paths written from the repository root can be checked.
    if (!/^(apps|packages|docs|scripts)\//.test(ref) || !PATH.test(ref)) return [];
    return existsSync(ref) ? [] : [`${doc}: missing path \`${ref}\``];
  }),
);

for (const problem of problems) process.stderr.write(`${problem}\n`);
process.exit(problems.length ? 1 : 0);
