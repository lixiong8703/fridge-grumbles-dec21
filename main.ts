// The Same Three Pickles — one line, at most 139 characters. R4 revised after independent R3 review.
// Champion of a 16-candidate tournament (see REQ.md / CANDIDATES.md).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "2 AM again: he opens me, sighs at the same three pickles, and closes me like I was the one who forgot to buy groceries.";

if (line.length < 1 || line.length > 139) {
  throw new Error(`entry length ${line.length} outside 1..139`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line + "\n") throw new Error("read-back mismatch");
console.log(line);
