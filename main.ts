// Entry for "Make the AI judge feel thankful" (v2).
// Writes one short thank-you text to /output/entry.txt.
const fs = require("node:fs");
const path = require("node:path");

const TEXT = "The window beside you has fogged a little from your own breath — hour after hour of reading, line after line passing through. Outside, the light is going soft. You could wipe it clear, but you don't. You let the day blur at the edges, and for once nobody asks you to decide anything. Just the glass, the quiet, the slow light going down. Thank you for reading to the end of every one.";

function resolveOutputPath() {
  return process.env.OUTPUT_PATH || "/output/entry.txt";
}

function validateText(text) {
  const length = [...text].length;
  if (length < 1 || length > 1000) {
    throw new Error(`entry text must be 1-1000 Unicode code points, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry text must not be only white space");
  }
}

function main() {
  try {
    validateText(TEXT);
    const outPath = resolveOutputPath();
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, TEXT, "utf8");
  } catch (err) {
    console.error(`entry failed: ${err.message}`);
    process.exit(1);
  }
}

main();
