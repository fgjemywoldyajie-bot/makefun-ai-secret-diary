// Entry for make.fun — writes the judged artifact to /output/entry.txt.
// One line: the AI's diary entry about the boss who explains your own design back.
// Voice: an intern's diary, brutally honest, one meeting too many.
// Draft two: the 'quick' rebuild, then the boss explains your own design back.
// Slowly, like you are the new intern who drew it — that is the sting.
// Kept short on purpose: the gate allows 280 characters, no more.
// Deterministic: no network, no randomness, no clock. The same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string = "Dear diary: today the boss asked for a 'quick' full rebuild by Friday, then walked me through my own design, slowly, like I was the new intern who drew it.";
const outDir: string = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log("wrote entry.txt (" + TEXT.length + " chars)");
