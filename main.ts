// One Line Only: Your Cat's Honest Review of You
//
// The deliverable is a single line: the honest review a cat would give its
// human, covering the food service, the closed doors, the laptop that is
// now a bed, and the 3am zoomies policy. This program writes that line to
// /output/entry.txt, exactly as the competition's gate expects: UTF-8 text
// of 1 to 120 characters, nothing else, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

// The line, written for this entry. The cat reviews its human the way a
// tenant reviews a landlord: every complaint lands, then the twist —
// the warm laptop is worth renewing the lease for.
const LINE =
  "Food's late, doors locked, 3am zoomies get a noise complaint - but the laptop's warm, so I'm renewing the lease.";

if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`Line is ${LINE.length} characters; the gate needs 1 to 120.`);
}
if (LINE.trim().length === 0) {
  throw new Error("Line is only white space; the gate would reject it.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
