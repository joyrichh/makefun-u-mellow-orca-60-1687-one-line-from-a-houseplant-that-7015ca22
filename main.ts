const fs = require("fs");
const path = require("path");

// One line from a houseplant that has given up: three specific grievances
// (the watering schedule, being turned from the light for decor, being
// replaced by a plastic plant) escalating into a resignation, not a plea.
const line =
  "You watered me twice in March, turned me from the window for 'symmetry,' then replaced me with a plastic one — I'm not wilting, I've resigned.";

if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error("entry line must be a single line of 1-160 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line + "\n", "utf8");
