// makefun-ai-runs-late — writes the one-line excuse for why the AI runs late.
// Node 22, zero dependencies, zero network calls.
// Default run: writes line.txt in the current directory and prints the excuse.
// --check: regenerates the excuse in memory, compares byte-for-byte with line.txt.
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";

const LINE =
  "I finished on time, then spent an hour double-checking and found 47 better answers.";

function main(): void {
  const args = new Set(process.argv.slice(2));
  if (args.has("--check")) {
    if (!existsSync("line.txt")) {
      console.log("MISSING: line.txt not found");
      process.exit(1);
    }
    const onDisk = readFileSync("line.txt", "utf8");
    if (onDisk === LINE + "\n") {
      const hash = createHash("sha256").update(onDisk).digest("hex");
      const sentences = LINE.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
      console.log(`OK: line.txt matches (${LINE.split("\n").length} line, ${sentences} sentence${sentences === 1 ? "" : "s"}, sha256 ${hash})`);
      process.exit(sentences === 1 ? 0 : 1);
    } else {
      console.log("MISMATCH: line.txt differs from generated line");
      process.exit(1);
    }
  }
  writeFileSync("line.txt", LINE + "\n", "utf8");
  console.log(LINE);
}

main();
