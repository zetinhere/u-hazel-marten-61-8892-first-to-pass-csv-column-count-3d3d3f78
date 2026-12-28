// CSV column count: one field count per input line, by the brief's scanner.
//
// The scanner, taken to the letter:
//   - A double-quote (U+0022) toggles the in-quotes flag, wherever it stands,
//     EXCEPT a double-quote immediately followed by another double-quote
//     while inside quotes: that pair is one literal quote, both characters
//     are consumed, and the flag stays on.
//   - A comma (U+002C) while the flag is off is a field boundary.
//   - A line's field count is one more than its boundary commas, so an
//     empty line has one field.
//   - A line ends at an LF (U+000A) and nowhere else; the flag resets at
//     every LF. Every line ends with an LF, the last one too, and no
//     further line follows it.
//
// Only those three ASCII bytes mean anything, and none of them can occur
// inside a multi-byte UTF-8 sequence, so the scan runs on the raw bytes:
// BOMs, NULs, emoji, look-alike commas/quotes and separator characters
// are inert payload. One linear pass, no recursion, no per-line copies,
// so the largest allowed file (12 MB, 500,000 lines, a 1 MB line with
// ~70,000 commas and ~70,000 quotes) is handled in well under a second.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const QUOTE = 0x22; // "
const COMMA = 0x2c; // ,
const LF = 0x0a; // \n

function countFields(data: Buffer): string {
  const answers: string[] = [];
  let fields = 1;
  let inQuotes = false;

  for (let i = 0; i < data.length; i++) {
    const byte = data[i];
    if (byte === LF) {
      answers.push(String(fields));
      fields = 1;
      inQuotes = false;
    } else if (byte === QUOTE) {
      if (inQuotes && data[i + 1] === QUOTE) {
        // Doubled quote inside quotes: one literal quote, flag stays on.
        // (data[i + 1] is undefined past the end, which never equals QUOTE,
        // and an LF next byte is not a quote either, so a quote at the end
        // of a line simply toggles.)
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (byte === COMMA && !inQuotes) {
      fields++;
    }
  }

  // The brief guarantees a trailing LF, so normally nothing is pending.
  // If a file ever ended without one, its last partial line still counts;
  // a wholly empty file has no lines and gets an empty answer.
  if (data.length > 0 && data[data.length - 1] !== LF) {
    answers.push(String(fields));
  }

  return answers.length === 0 ? "" : answers.join("\n") + "\n";
}

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
  if (!inputName) throw new Error("no .in file in the input directory");
  const data = readFileSync(join(inputDir, inputName));
  const outputName = inputName.slice(0, -".in".length) + ".out";
  writeFileSync(join(outputDir, outputName), countFields(data));
}

main();
