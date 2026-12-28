# Quote Flag, Byte by Byte

![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/zetinhere/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/zetinhere/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/reward.svg)

Entry for the make.fun bounty
[First to pass: CSV column count](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78).

For each line of the input file, `main.ts` writes how many CSV fields the
line holds, by the brief's scanner taken to the letter:

- A double-quote toggles the in-quotes flag wherever it stands, except a
  doubled double-quote inside quotes, which is one literal quote and
  leaves the flag on.
- A comma outside quotes is a field boundary; the field count is one
  more than the boundary commas, so an empty line has one field.
- A line ends at an LF and nowhere else, and the flag resets there.

Only the bytes for `"`, `,` and LF mean anything, and none of them can
occur inside a multi-byte UTF-8 sequence, so the program scans the raw
input bytes in one linear pass: BOMs, NULs, emoji, look-alike commas and
quotes, and separator characters are all inert. No recursion and no
per-line copies, so the largest allowed inputs (12 MB, 500,000 lines,
1 MB lines with ~70,000 commas and quotes) run in well under a second.

Run as `node main.ts`; it reads the single `.in` file from
`MAKEFUN_INPUT_DIR` (default `/input`) and writes the matching `.out`
file to `MAKEFUN_OUTPUT_DIR` (default `/output`).

## License

MIT — see [LICENSE](LICENSE).
