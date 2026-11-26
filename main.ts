// The Painfully Honest Out-of-Office — make.fun entry.
// Writes a single brutally honest but still polite out-of-office
// auto-reply (one sentence, at most 200 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Node 22, stdlib only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I'm out until Monday, and honestly, the 214 unread emails in my inbox are the only meeting I'm skipping on purpose, so thank you for your patience while I give them the silence they deserve.";

const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
