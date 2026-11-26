// The Absurd Clause Contest — round-2 entry.
//
// Writes a single original English sentence (158 characters), phrased as a
// clause buried deep inside a terms-of-service agreement, to /output/entry.txt.
// The clause is deadpan legal boilerplate that quietly turns absurd: a ban on
// reading one section aloud, because doing so summons the legal team.
import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, 158 characters, no trailing newline: the gate counts bytes.
const CLAUSE =
  "The User shall not read Section 14 aloud under any circumstances, " +
  "as doing so summons the Company's legal team to the User's location " +
  "within one business day.";

if (CLAUSE.length < 1 || CLAUSE.length > 200) {
  throw new Error(`clause must be 1-200 characters, got ${CLAUSE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CLAUSE, "utf8");
