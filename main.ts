// The Worst Sentence in a Code Review — make.fun entry.
// Deterministic: writes one fixed sentence to entry.txt, no network,
// no clock, no randomness. Node standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why this line works as the worst thing to hear in a code review:
// it turns one harmless, reasonable request (rename a variable) into a
// PR that spirals out of control — 47 replies, no approvals, and a
// failing test nobody will own. Every detail is specific to real
// review work (a variable name, a PR, a failing test), and it sounds
// like something a teammate would actually say out loud.
const PART_A = "I left one comment — 'can we rename data2?' — ";
const PART_B = "and now the PR has 47 replies, zero approvals, ";
const PART_C = "and a failing test nobody owns.";

const LINE = PART_A + PART_B + PART_C;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
