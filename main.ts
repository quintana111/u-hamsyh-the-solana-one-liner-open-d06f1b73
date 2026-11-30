// The Solana One-Liner Open — entry runner.
// Writes one line of copy pitching Solana (the network) to entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1-200 chars, not whitespace-only.
import { writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { dirname, join, resolve, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "A singer in Lagos sells one song for ten cents and keeps all ten \u2014 Solana moves it in a blink, no middleman taking half.";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The entry must satisfy the gate before anything is written.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  fail(`entry is ${ENTRY.length} chars; the gate requires 1-200 chars`);
}
if (ENTRY.trim().length === 0) {
  fail("entry is whitespace-only; the gate requires non-blank text");
}

function resolveOutputPath() {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) {
    return join(resolve(envDir), "entry.txt");
  }
  const envPath = process.env.OUTPUT_PATH;
  if (envPath) {
    return resolve(envPath);
  }
  const arg = process.argv[2];
  if (arg) {
    const p = resolve(arg);
    // A directory is: an existing directory, a trailing-slash path, or a
    // path whose last segment has no file extension (e.g. /output).
    // A non-existent path with an extension (e.g. entry.txt) is a file.
    const looksLikeDir =
      arg.endsWith("/") ||
      (existsSync(p) && statSync(p).isDirectory()) ||
      !/\.[^/.]+$/.test(p.split("/").pop());
    if (looksLikeDir) {
      return join(p, "entry.txt");
    }
    return p;
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
const outDir = dirname(outPath);

// Never write into the repository itself (the grader mounts it read-only).
if (resolve(outDir) === resolve(SCRIPT_DIR)) {
  fail("refusing to write entry.txt inside the repository directory");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
