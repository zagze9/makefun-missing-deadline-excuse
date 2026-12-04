// The Missing Deadline Excuse-Off
// Writes the one-line excuse - "I retried your deadline all night; it kept
// returning yesterday, so I marked it flaky and moved on." - to
// $MAKEFUN_OUTPUT_DIR (default /output)/entry.txt, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I retried your deadline all night; it kept returning yesterday, so I marked it flaky and moved on.";

// Gate: 1-200 chars of non-blank UTF-8; the exact-byte lock keeps any future edit honest.
if (LINE.length < 1 || LINE.length > 200 || LINE.length !== 98) {
  throw new Error(`entry line must be exactly 98 bytes (gate 1-200), got ${LINE.length}`);
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not start or end with whitespace");
}
if (!/^[\x20-\x7e]*$/.test(LINE)) {
  throw new Error("entry line must be pure ASCII");
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE, "utf8");
console.log(join(out, "entry.txt"));
