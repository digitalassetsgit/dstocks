// Cross-platform entry for `npm run assets`. The handoff folder only exists on the build box;
// elsewhere (e.g. Windows) public/ already contains the exported assets, so this is a no-op.
import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
const HANDOFF = "/workspace/output/dstocks-handoff";
if (!existsSync(HANDOFF)) {
  console.log(`assets: ${HANDOFF} not found, skipping (using the files already in public/)`);
  process.exit(0);
}
const r = spawnSync("python3", ["scripts/assets.py"], { stdio: "inherit" });
process.exit(r.status ?? 0);
