const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const type = process.argv[2] || "patch";

const themePath = path.join(root, "theme.json");
const modPath = path.join(root, "mod.json");
const theme = JSON.parse(fs.readFileSync(themePath, "utf8"));
const mod = JSON.parse(fs.readFileSync(modPath, "utf8"));

const current = theme.version;
const parts = current.split(".").map(Number);

if (type === "major") {
  parts[0]++; parts[1] = 0; parts[2] = 0;
} else if (type === "minor") {
  parts[1]++; parts[2] = 0;
} else if (type === "patch") {
  parts[2]++;
} else if (type.startsWith("v")) {
  // explicit version like v1.2.3
  const explicit = type.replace(/^v/, "");
  const newParts = explicit.split(".").map(Number);
  if (newParts.length !== 3 || newParts.some(isNaN)) {
    console.error("Invalid version:", type);
    process.exit(1);
  }
  theme.version = explicit;
  mod.version = explicit;
  fs.writeFileSync(themePath, JSON.stringify(theme, null, 2) + "\n");
  fs.writeFileSync(modPath, JSON.stringify(mod, null, 2) + "\n");
  console.log(`Bumped to ${explicit}`);
  process.exit(0);
} else {
  console.error("Usage: node bump.js [patch|minor|major|vX.Y.Z]");
  process.exit(1);
}

const next = parts.join(".");
theme.version = next;
mod.version = next;
fs.writeFileSync(themePath, JSON.stringify(theme, null, 2) + "\n");
fs.writeFileSync(modPath, JSON.stringify(mod, null, 2) + "\n");

// Update UC.js headers
const chromeDir = path.join(root, "chrome");
const ucFiles = fs.readdirSync(chromeDir).filter((f) => f.endsWith(".uc.js"));
for (const file of ucFiles) {
  const fp = path.join(chromeDir, file);
  const content = fs.readFileSync(fp, "utf8");
  const updated = content.replace(/@version\s+\S+/, `@version         ${next}`);
  fs.writeFileSync(fp, updated);
}

console.log(`Bumped ${current} → ${next}`);
