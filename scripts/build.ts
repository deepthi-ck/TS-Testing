import { spawnSync } from "child_process";

const result = spawnSync("npx", ["tsc", "-p", "tsconfig.build.json"], { stdio: "inherit", shell: true });
process.exit(result.status === null ? 1 : result.status);
