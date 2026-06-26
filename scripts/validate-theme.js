const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const theme = JSON.parse(fs.readFileSync(path.join(root, "theme.json"), "utf8"));

const required = ["id", "name", "description", "author", "version", "createdAt", "updatedAt"];
const missing = required.filter((k) => !theme[k]);

if (missing.length) {
  console.error("[FAIL] Missing required fields in theme.json:", missing.join(", "));
  process.exit(1);
}

if (!theme.style?.chrome) {
  console.error("[FAIL] theme.json: missing style.chrome");
  process.exit(1);
}

if (!theme.scripts || typeof theme.scripts !== "object") {
  console.error("[FAIL] theme.json: missing or invalid scripts");
  process.exit(1);
}

for (const [name, script] of Object.entries(theme.scripts)) {
  if (!script.name || !script.description || !script.include) {
    console.error(`[FAIL] theme.json: script "${name}" missing required fields`);
    process.exit(1);
  }
  const filePath = path.join(root, name);
  if (!fs.existsSync(filePath)) {
    console.error(`[FAIL] theme.json: script file "${name}" not found`);
    process.exit(1);
  }
}

if (!theme.preferences) {
  console.error("[FAIL] theme.json: missing preferences");
  process.exit(1);
}

console.log("[OK] theme.json is valid");
