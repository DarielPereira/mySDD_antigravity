#!/usr/bin/env node
/**
 * Antigravity PreToolUse safety hook for run_command.
 *
 * Blocks:
 *   1. Destructive git operations (`git reset --hard`, `git push --force` / `-f`)
 *   2. Direct `git commit` or `git push` on protected branches (`main`, `master`)
 *   3. Explicit `git push` targeting `main` or `master`
 *
 * Contract: Reads camelCase JSON from stdin and always outputs valid JSON
 * with `decision: "allow"` (pass-through) or `decision: "deny"` + `reason`.
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";

const PROTECTED_BRANCHES = new Set(["main", "master"]);

function respond(decision, reason) {
  const payload = reason ? { decision, reason } : { decision };
  process.stdout.write(`${JSON.stringify(payload)}\n`);
}

function getCurrentBranch(cwd) {
  try {
    // symbolic-ref works even on an unborn branch before the first commit
    return execFileSync("git", ["symbolic-ref", "--short", "HEAD"], {
      cwd,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return "";
  }
}

function checkCommand(command, cwd) {
  // Split into rough shell command segments (by ;, &&, ||, |, newline) so
  // mentions of "git commit" inside echo/pytest/node arguments do not false-positive.
  const segments = command
    .split(/(?:&&|\|\||[;|\r\n])+/)
    .map((s) => s.trim())
    .filter(Boolean);

  for (const seg of segments) {
    // Only inspect segments that actually invoke `git` (optionally prefixed by env vars or `command`)
    if (!/^(?:[A-Z_][A-Z0-9_]*=\S+\s+)*(?:command\s+)?git(?:\.exe)?\b/i.test(seg)) {
      continue;
    }

    // 1. Block `git reset --hard`
    if (/\breset\b.*\s--hard(?:\s|$)/i.test(seg)) {
      return "Blocked by safety hook: 'git reset --hard' is destructive and disallowed. Use a safe revert or ask the user to run it manually.";
    }

    // 2. Block force pushes (`git push ... --force` or `-f`)
    if (/\bpush\b.*(?:\s--force(?:\s|$)|\s-f(?:\s|$))/i.test(seg)) {
      return "Blocked by safety hook: force-pushing ('git push --force' / '-f') is disallowed.";
    }

    // 3. Block explicit push targeting main or master (e.g. `git push origin main` or `HEAD:main`)
    if (/\bpush\b.*(?:\s|:|\/)(?:main|master)(?:\s|$)/i.test(seg)) {
      return "Blocked by safety hook: pushing directly to 'main'/'master' is disallowed. Push a feature branch and open a PR instead.";
    }

    // 4. Block `git commit` or `git push` when currently on main/master
    if (/\b(commit|push)\b/i.test(seg)) {
      const branch = getCurrentBranch(cwd);
      if (PROTECTED_BRANCHES.has(branch)) {
        return `Blocked by safety hook: cannot run 'git commit' or 'git push' on protected branch '${branch}'. Switch to a feature branch first (e.g. git checkout -b feat/001-my-feature).`;
      }
    }
  }

  return null;
}

function main() {
  let raw = "";
  try {
    raw = fs.readFileSync(0, "utf8");
  } catch {
    respond("allow");
    return;
  }

  let payload;
  try {
    payload = raw.trim() ? JSON.parse(raw) : {};
  } catch {
    respond("allow");
    return;
  }

  const toolName = payload?.toolCall?.name;
  if (toolName !== "run_command") {
    respond("allow");
    return;
  }

  const command = String(payload?.toolCall?.args?.CommandLine ?? "");
  const cwd = payload?.cwd || payload?.workspacePaths?.[0] || process.cwd();

  const denialReason = checkCommand(command, cwd);
  if (denialReason) {
    respond("deny", denialReason);
  } else {
    respond("allow");
  }
}

main();
