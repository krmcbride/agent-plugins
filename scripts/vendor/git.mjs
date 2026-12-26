// Runs git. Work in the tool's own temporary repositories ignores user and system config, so a personal
// setting such as diff.noprefix cannot change a patch. Talking to upstream keeps the user's config, which
// may hold a proxy or credentials.

import { execFileSync } from "node:child_process";

const run = (env) => (cwd, ...args) => execFileSync("git", args, { cwd, env, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });

export const git = run({ ...process.env, GIT_CONFIG_GLOBAL: "/dev/null", GIT_CONFIG_NOSYSTEM: "1" });
export const gitRemote = run(process.env);

const ATTEMPTS = 3;
const sleep = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

// Runs a step that reaches upstream again when it fails, since one refused or dropped request should not
// fail a check. The step must be safe to repeat. A failure that is not the network's costs a few seconds.
export function retrying(step) {
  for (let attempt = 1; ; attempt++) {
    try {
      return step();
    } catch (error) {
      if (attempt === ATTEMPTS) throw error;
      console.error(`retrying after: ${error.message.trim()}`);
      sleep(attempt * 2000);
    }
  }
}
