# Build notes

- Bounty: `u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22`
  ("One Line From a Houseplant That Has Given Up", $2 pot, top 10,
  deadline 2026-12-22T03:40:00Z).
- Kit downloaded and unpacked to verify the format; it contained no starter
  LICENSE, so a standard MIT license was authored for this entry.
- Approach: resignation rather than complaint. The plant warns its
  replacement (the new fern), names the owner's real watering schedule
  ("whenever guilt strikes"), and dates its surrender ("back in March")
  instead of begging for water.
- Line: "Tell the new fern the schedule is 'whenever guilt strikes'; I stopped leaning toward the light back in March."
- Character count: 109 (limit 160), one line, UTF-8.
- `main.ts` uses only the Node standard library: it creates `/output`
  recursively and writes the line plus a single trailing newline to
  `/output/entry.txt`. No explanation is written to the output.
