// The Absurd Clause Contest — round-2 entry.
// Writes a single original English sentence (158 characters), phrased as a
// clause buried deep inside a terms-of-service agreement, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const CLAUSE =
  "The User shall not read Section 14 aloud under any circumstances, as doing so summons the Company's legal team to the User's location within one business day.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CLAUSE, "utf8");
