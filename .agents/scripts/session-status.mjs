#!/usr/bin/env node
/**
 * Antigravity SessionStart hook.
 *
 * Inspects live repository state (git branch/status, active stacks, specs &
 * task progress) and injects:
 *   1. An inline Markdown status & SDD flow banner (`metadata.user_markdown`)
 *   2. A structured snapshot + onboarding hint for the model (`systemMessage`)
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

function runGit(args, cwd) {
  try {
    return execFileSync("git", args, {
      cwd,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return null;
  }
}

function parseStatusField(content) {
  const match = content.match(/^\s*-\s*\*\*Status\*\*:\s*(.+)$/im);
  return match ? match[1].trim() : "Unknown";
}

function countPlanTasks(content) {
  const done = (content.match(/^\s*-\s*\[[xX]\]\s+/gm) || []).length;
  const open = (content.match(/^\s*-\s*\[\s\]\s+/gm) || []).length;
  return { done, open, total: done + open };
}

function scanSpecs(rootDir) {
  const specsDir = path.join(rootDir, "specs");
  if (!fs.existsSync(specsDir)) {
    return [];
  }

  let entries = [];
  try {
    entries = fs
      .readdirSync(specsDir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && /^\d{3}-/.test(d.name))
      .map((d) => d.name)
      .sort();
  } catch {
    return [];
  }

  return entries.map((dirName) => {
    const dirPath = path.join(specsDir, dirName);
    const specPath = path.join(dirPath, "spec.md");
    const planPath = path.join(dirPath, "plan.md");

    const hasSpec = fs.existsSync(specPath);
    const hasPlan = fs.existsSync(planPath);

    const specStatus = hasSpec ? parseStatusField(fs.readFileSync(specPath, "utf8")) : "Missing";
    const planContent = hasPlan ? fs.readFileSync(planPath, "utf8") : "";
    const planStatus = hasPlan ? parseStatusField(planContent) : "Not created";
    const tasks = hasPlan ? countPlanTasks(planContent) : { done: 0, open: 0, total: 0 };

    return {
      name: dirName,
      hasSpec,
      hasPlan,
      specStatus,
      planStatus,
      tasks,
    };
  });
}

function detectStacks(rootDir) {
  const stacks = [];
  if (fs.existsSync(path.join(rootDir, "backend", "pyproject.toml"))) {
    stacks.push("backend (Python / uv)");
  }
  if (fs.existsSync(path.join(rootDir, "web", "package.json"))) {
    stacks.push("web (TypeScript / npm)");
  }
  return stacks;
}

function inspectProjectOverview(rootDir) {
  const overviewPath = path.join(rootDir, "docs", "project-overview.md");
  if (!fs.existsSync(overviewPath)) {
    return "missing";
  }
  try {
    const content = fs.readFileSync(overviewPath, "utf8");
    const status = parseStatusField(content).toLowerCase();
    if (status.startsWith("template") || content.includes("# Project Overview: <Project Name>")) {
      return "template";
    }
    return "active";
  } catch {
    return "missing";
  }
}

function determineRecommendation({ branch, hasCommits, activeSpec, overviewState }) {
  if (!hasCommits) {
    return {
      phase: "Setup",
      action:
        "No commits yet. Create the initial baseline commit on `main`, seed `docs/project-overview.md` from your project notes, then start your first feature with **`sdd-specify`**.",
    };
  }

  if (activeSpec) {
    const specLower = activeSpec.specStatus.toLowerCase();
    const planLower = activeSpec.planStatus.toLowerCase();

    if (specLower === "draft" || specLower === "unknown") {
      return {
        phase: "1. Specify (`sdd-specify`)",
        action: `Review and approve \`specs/${activeSpec.name}/spec.md\`, then move to **\`sdd-plan\`**.`,
      };
    }
    if (!activeSpec.hasPlan || planLower === "draft" || activeSpec.tasks.total === 0) {
      return {
        phase: "2. Plan (`sdd-plan`)",
        action: `Create, approve, or add atomic tasks to \`specs/${activeSpec.name}/plan.md\` with **\`sdd-plan\`** before writing code.`,
      };
    }
    if (activeSpec.tasks.open > 0) {
      return {
        phase: "3. Implement (`sdd-implement`)",
        action: `Continue TDD implementation with **\`sdd-implement\`** (${activeSpec.tasks.done}/${activeSpec.tasks.total} tasks complete in \`specs/${activeSpec.name}/plan.md\`).`,
      };
    }
    if (activeSpec.tasks.total > 0 && specLower !== "done") {
      return {
        phase: "4. Ship (`sdd-ship`)",
        action: `All ${activeSpec.tasks.total} tasks are checked off — run **\`sdd-ship\`** to validate, update \`docs/project-overview.md\`, push \`${branch}\`, and draft the PR summary.`,
      };
    }
  }

  if (overviewState !== "active") {
    return {
      phase: "0. Project Overview",
      action:
        "`docs/project-overview.md` is still an unfilled template. Share your project notes/vision to populate it first, then start your first feature with **`sdd-specify`**.",
    };
  }

  const isMain = branch === "main" || branch === "master";
  if (isMain) {
    return {
      phase: "1. Specify (`sdd-specify`)",
      action:
        "On `main` with no active feature. Describe what you want to build and invoke **`sdd-specify`** to open a `feat/NNN-<slug>` branch and draft `spec.md`.",
    };
  }

  return {
    phase: "1. Specify (`sdd-specify`)",
    action: `On branch \`${branch}\` with no active spec. Switch to \`main\` or start a spec with **\`sdd-specify\`**.`,
  };
}

function buildStatusReport(rootDir) {
  const projectName = path.basename(rootDir) || "project";
  const branch =
    runGit(["symbolic-ref", "--short", "HEAD"], rootDir) ||
    runGit(["rev-parse", "--short", "HEAD"], rootDir) ||
    "(no git repo)";
  const lastCommit = runGit(["log", "-1", "--pretty=format:%h %s"], rootDir);
  const hasCommits = Boolean(lastCommit);
  const porcelain = runGit(["status", "--porcelain"], rootDir);
  const dirtyCount = porcelain ? porcelain.split(/\r?\n/).filter(Boolean).length : 0;
  const remoteUrl = runGit(["remote", "get-url", "origin"], rootDir);

  const stacks = detectStacks(rootDir);
  const overviewState = inspectProjectOverview(rootDir);
  const specs = scanSpecs(rootDir);

  const branchSlugMatch = branch.match(/^(?:feat|fix|chore)\/(\d{3}-.+)$/);
  const activeSpec =
    (branchSlugMatch && specs.find((s) => s.name === branchSlugMatch[1])) ||
    [...specs].reverse().find((s) => s.specStatus.toLowerCase() !== "done") ||
    null;

  const doneCount = specs.filter((s) => s.specStatus.toLowerCase() === "done").length;
  const rec = determineRecommendation({ branch, hasCommits, activeSpec, overviewState });

  const worktreeLabel = dirtyCount === 0 ? "clean" : `${dirtyCount} uncommitted change(s)`;
  const overviewLabel =
    overviewState === "active"
      ? "`docs/project-overview.md` (Active)"
      : overviewState === "template"
        ? "`docs/project-overview.md` (*template — not yet filled*)"
        : "*missing*";
  const activeSpecLine = activeSpec
    ? `\`specs/${activeSpec.name}\` (spec: **${activeSpec.specStatus}**, plan: **${activeSpec.planStatus}**, tasks: **${activeSpec.tasks.done}/${activeSpec.tasks.total}**)`
    : specs.length === 0
      ? "None yet (`0` specs)"
      : `None active (${doneCount}/${specs.length} completed)`;

  const userMarkdown = [
    `### Project Status: \`${projectName}\``,
    `- **Branch**: \`${branch}\` (${worktreeLabel})${remoteUrl ? "" : " · *no `origin` remote*"}`,
    `- **Last commit**: ${lastCommit ? `\`${lastCommit}\`` : "*none yet*"}`,
    `- **Workspaces**: ${stacks.length ? stacks.join(", ") : "custom"}`,
    `- **Project overview**: ${overviewLabel}`,
    `- **Active spec**: ${activeSpecLine}`,
    `- **Recommended next step**: ${rec.action}`,
    "",
    "**SDD Flow**: `docs/project-overview.md` (vision & decisions) → `sdd-specify` → `sdd-plan` → `sdd-implement` → `sdd-ship`",
  ].join("\n");

  const modelSystemMessage = [
    `[SessionStart Project Snapshot for ${projectName}]`,
    `Branch: ${branch} (${worktreeLabel})`,
    `LastCommit: ${lastCommit || "none"}`,
    `RemoteOrigin: ${remoteUrl ? "configured" : "not configured"}`,
    `Workspaces: ${stacks.length ? stacks.join(", ") : "none detected"}`,
    `ProjectOverview: ${overviewState} (docs/project-overview.md)`,
    `SpecsTotal: ${specs.length} (Done: ${doneCount})`,
    `ActiveSpec: ${
      activeSpec
        ? `${activeSpec.name} [spec=${activeSpec.specStatus}, plan=${activeSpec.planStatus}, tasks=${activeSpec.tasks.done}/${activeSpec.tasks.total}]`
        : "none"
    }`,
    `RecommendedPhase: ${rec.phase}`,
    `RecommendedAction: ${rec.action.replaceAll("**", "")}`,
    "",
    "Session Onboarding Instruction: On your first reply of this session, briefly confirm the current project state above and guide the user on the expected SDD workflow step to continue (without running redundant git/ls discovery commands unless needed).",
  ].join("\n");

  return { userMarkdown, modelSystemMessage };
}

function main() {
  let raw = "";
  try {
    raw = fs.readFileSync(0, "utf8");
  } catch {
    // Ignore stdin read issues and fall back to process.cwd()
  }

  let payload = {};
  try {
    payload = raw.trim() ? JSON.parse(raw) : {};
  } catch {
    payload = {};
  }

  const rootDir = payload?.workspacePaths?.[0] || payload?.cwd || process.cwd();
  const { userMarkdown, modelSystemMessage } = buildStatusReport(rootDir);

  const output = {
    injectSteps: [
      {
        systemMessage: {
          systemMessage: modelSystemMessage,
          metadata: {
            user_markdown: userMarkdown,
          },
        },
      },
    ],
  };

  process.stdout.write(`${JSON.stringify(output)}\n`);
}

main();
