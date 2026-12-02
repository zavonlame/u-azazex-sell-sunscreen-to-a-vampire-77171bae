// A vampire walks into daylight — but only because the pitch below
// promises sparkle without the usual catering-related consequences.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole sales pitch, kept verbatim as the fallback literal.
const PITCH =
  "Count, this SPF 100 lets you attend a noon beach wedding, sparkle entirely on purpose, and watch one sunrise without becoming the catering.";

// Gate phrasing for this contest: one line, comfortably under the cap.
function checkPitch(text: string): void {
  if (text.includes("\n")) throw new Error("pitch must stay on one line");
  if (text.length === 0 || text.length > 199) {
    throw new Error(`pitch length ${text.length} outside 1..199`);
  }
}

checkPitch(PITCH);

// Sanity: the Count must be addressed and the SPF claim must survive edits.
for (const required of ["Count,", "SPF 100", "sunrise"]) {
  if (!PITCH.includes(required)) throw new Error(`pitch lost "${required}"`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${PITCH}\n`, "utf8");
console.log(
  `sunscreen pitch delivered to ${destination}: ${PITCH.length} characters, zero vampires harmed`,
);
