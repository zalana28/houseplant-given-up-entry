// One line from a houseplant that has quietly given up.
// Not angry, not begging: it warns the replacement plant, names the real
// watering schedule, and admits it stopped leaning toward the light
// months ago. Resignation with a date on it reads sadder than a complaint.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tell the new fern the schedule is 'whenever guilt strikes'; I stopped leaning toward the light back in March.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
