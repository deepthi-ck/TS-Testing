import * as fs from "fs";
import * as path from "path";

const root = path.join(__dirname, "..");
const required = [
  "package.json",
  "package-lock.json",
  "tsconfig.json",
  "tsconfig.build.json",
  ".nvmrc",
  "src/app.ts",
  "src/server.ts",
  "docs/metric-coverage.md",
  "docs/tool-coverage.md",
  "docs/version-compatibility.md",
  "docs/confidence-engine-coverage.md",
  "docs/security-coverage.md",
  "docs/testable-execution.md",
  "infrastructure/terraform/main.tf",
  ".github/workflows/ci.yml"
];
const missing = required.filter((rel) => !fs.existsSync(path.join(root, rel)));
if (missing.length > 0) {
  console.error("Missing required files:\n" + missing.join("\n"));
  process.exit(1);
}
console.log("TS-Testing validate: " + required.length + " required files present");
