const fs = require("fs");
const path = require("path");

const files = [
  { path: "theme.json", key: "version" },
  { path: "mod.json", key: "version" },
  { path: "chrome/zenai-providers.uc.js", regex: /@version\s+(\S+)/ },
  { path: "chrome/zenai-context.uc.js", regex: /@version\s+(\S+)/ },
  { path: "chrome/zenai-popup.uc.js", regex: /@version\s+(\S+)/ },
  { path: "chrome/zenai-overlay.uc.js", regex: /@version\s+(\S+)/ },
  { path: "chrome/zenai-contextmenu.uc.js", regex: /@version\s+(\S+)/ },
  { path: "chrome/zenai-sessions.uc.js", regex: /@version\s+(\S+)/ },
  { path: "chrome/zenai-newtab.uc.js", regex: /@version\s+(\S+)/ },
];

const root = path.resolve(__dirname, "..");
const versions = [];

for (const f of files) {
  const fullPath = path.join(root, f.path);
  const content = fs.readFileSync(fullPath, "utf8");
  let version;
  if (f.key) {
    const json = JSON.parse(content);
    version = json[f.key];
  } else if (f.regex) {
    const match = content.match(f.regex);
    if (match) version = match[1];
  }
  if (!version) {
    console.error(`[FAIL] No version found in ${f.path}`);
    process.exit(1);
  }
  versions.push(version);
}

const unique = [...new Set(versions)];
if (unique.length !== 1) {
  console.error("[FAIL] Version mismatch across files:", versions);
  process.exit(1);
}

console.log(`[OK] All files at version ${unique[0]}`);
