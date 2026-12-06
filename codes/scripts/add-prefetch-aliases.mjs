// Runs after the GitHub Pages build (see "build:pages" in package.json).
//
// Next.js saves the small page-data files used for fast navigation inside
// folders, for example  out/co-work/__next.co-work/__PAGE__.txt
// but the browser asks for them with dots, for example
//                       out/co-work/__next.co-work.__PAGE__.txt
// A plain file host such as GitHub Pages cannot translate between the two, so
// every request would fail with "404 not found". This copies each file to the
// name the browser asks for. Nothing is removed, so it is safe to run twice.
import { copyFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = "out";

if (!existsSync(outDir)) {
  console.error('The "out" folder was not found. Run the export build first.');
  process.exit(1);
}

let copied = 0;

// All files inside `dir`, as arrays of path parts, for example ["a", "b.txt"]
function filesIn(dir, parts = []) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory()
      ? filesIn(full, [...parts, name])
      : [[...parts, name]];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;

    if (name.startsWith("__next.")) {
      for (const parts of filesIn(full)) {
        if (!parts.at(-1).endsWith(".txt")) continue;
        copyFileSync(join(full, ...parts), join(dir, `${name}.${parts.join(".")}`));
        copied += 1;
      }
    } else {
      walk(full);
    }
  }
}

walk(outDir);
console.log(`Added ${copied} page-data files under the names the browser requests.`);
