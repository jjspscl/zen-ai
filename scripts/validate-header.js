const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const chromeDir = path.join(root, "chrome");
const files = fs.readdirSync(chromeDir).filter((f) => f.endsWith(".uc.js"));

let allOk = true;

for (const file of files) {
  const content = fs.readFileSync(path.join(chromeDir, file), "utf8");
  const required = [
    { field: "name", regex: /@name\s+\S+/ },
    { field: "version", regex: /@version\s+\S+/ },
    { field: "description", regex: /@description\s+\S+/ },
    { field: "author", regex: /@author\s+\S+/ },
    { field: "include", regex: /@include\s+\S+/ },
    { field: "run-at", regex: /@run-at\s+\S+/ },
  ];

  for (const { field, regex } of required) {
    if (!regex.test(content)) {
      console.error(`[FAIL] ${file}: missing @${field}`);
      allOk = false;
    }
  }
}

if (allOk) {
  console.log(`[OK] All ${files.length} UC.js headers valid`);
} else {
  process.exit(1);
}
