import { spawnSync } from "child_process";

const result = spawnSync("npx", ["vitest", "run", "--coverage"], { stdio: "inherit", shell: true });
process.exit(result.status === null ? 1 : result.status);
