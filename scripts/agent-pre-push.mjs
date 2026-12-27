#!/usr/bin/env node
/**
 * Native git `pre-push` entry for coding agents only.
 *
 * Humans: no-op (exit 0) — self-responsible; not forced by the hook.
 *
 * Agents: every push runs the gate — draft, ready, or no PR at all. Publishing
 * runs the same gate whichever way it is reached: `pnpm pr:ready` explicitly, or
 * raw `gh pr ready`, which the shim gates rather than refuses.
 *
 * Ship gate — quick checks of what the branch changed against `origin/main`:
 *   1. `oxfmt --check` on the changed files
 *   2. `check` and `lint` of each changed package
 *   3. the changed test files
 *
 * The full type check, lint, build and test suites run in CI (`ci.yml`) on every
 * pull request, drafts included. Never add them here.
 *
 * Checks run **once**, at the right moment: the validated HEAD SHA is cached
 * under `.run/`, so a commit is never re-validated because it was pushed twice.
 * Agents should not hand-run these separately.
 *
 * Detection: GROK_AGENT / T3_AGENT / AI_AGENT / Claude / Cursor / Codex env.
 * Humans only: SKIP_AGENT_PREPUSH=1 git push
 * Agents must never set that flag or use git push --no-verify.
 */
import { spawnSync } from "node:child_process"
import { existsSync, readFileSync } from "node:fs"
import path from "node:path"
import process from "node:process"
import { fileURLToPath } from "node:url"
import { isCodingAgent } from "./lib/agent-env.mjs"
import {
  isShipGateForce,
  isShipGateShaCached,
  readHeadSha,
  readShipGateCache,
  writeShipGateCache
} from "./lib/agent-ship-gate-cache.mjs"

export { isCodingAgent }

/**
 * The gate shells out to workspace binaries that live in `node_modules/.bin`.
 * pnpm and the hook both put that on PATH, so every caller happens to work and
 * the dependency stays invisible — until something runs the gate from a bare
 * process, where it dies with "command not found". Supply it explicitly so the
 * gate does not depend on how it was invoked.
 *
 * @param {string} root
 * @param {NodeJS.ProcessEnv} env
 */
const withRepoBin = (root, env) => {
  const repoBin = path.join(root, "node_modules", ".bin")
  const current = (env["PATH"] ?? "").split(path.delimiter).filter(Boolean)
  if (current.some((entry) => path.resolve(entry) === repoBin)) return env
  return { ...env, PATH: [repoBin, ...current].join(path.delimiter) }
}

const run = (label, args, opts = {}) => {
  console.error(`agent ship-gate: ${label}`)
  const result = spawnSync(args[0], args.slice(1), {
    stdio: "inherit",
    shell: false,
    cwd: opts.cwd ?? process.cwd(),
    env: opts.env ?? process.env
  })
  const status = result.status === null ? 1 : result.status
  if (status !== 0) {
    console.error(`agent ship-gate: failed: ${label} (exit ${status})`)
    process.exit(status)
  }
}

export const isWorktreeClean = (root = process.cwd(), opts = {}) => {
  const runGit =
    opts.runGit ?? ((args, runOpts) => spawnSync("git", args, { cwd: runOpts.cwd, encoding: "utf8", shell: false }))
  const result = runGit(["status", "--porcelain=v1", "--untracked-files=normal"], { cwd: root })
  return result.status === 0 && String(result.stdout ?? "").trim() === ""
}

/**
 * Files the branch adds or changes against `origin/main`. Stops when git cannot
 * tell: an empty list would pass the gate without checking anything.
 *
 * @param {string} root
 */
const readChangedFiles = (root) => {
  const result = spawnSync("git", ["diff", "--name-only", "-z", "--diff-filter=d", "origin/main...HEAD"], {
    cwd: root,
    encoding: "utf8",
    shell: false
  })
  if (result.status !== 0) {
    console.error(`agent ship-gate: cannot compare with origin/main — ${String(result.stderr ?? "").trim()}`)
    process.exit(1)
  }
  return result.stdout.split("\0").filter(Boolean)
}

/**
 * Which quick checks the changed files need. Root files (lockfile, tsconfig) only
 * get the format check: what they do to every package is for CI to find out.
 *
 * @param {string[]} files
 * @param {(dir: string) => Record<string, string>} readScripts `scripts` of the package in `dir`
 * @returns {{ label: string, args: string[], dir: string }[]}
 */
export const planShipGate = (files, readScripts) => {
  if (files.length === 0) return []
  const steps = [
    {
      label: "format of the changed files",
      args: ["oxfmt", "--check", "--no-error-on-unmatched-pattern", ...files],
      dir: "."
    }
  ]
  const dirs = [...new Set(files.flatMap((file) => /^packages\/[^/]+(?=\/)/.exec(file)?.[0] ?? []))].sort()
  for (const dir of dirs) {
    const own = files.filter((file) => file.startsWith(`${dir}/`)).map((file) => file.slice(dir.length + 1))
    if (own.every((file) => file.endsWith(".md"))) continue
    const scripts = readScripts(dir)
    for (const script of ["check", "lint"]) {
      if (scripts[script]) steps.push({ label: `${dir}: ${script}`, args: ["pnpm", "run", script], dir })
    }
    const tests = own.filter((file) => /\.test\.[cm]?tsx?$/.test(file))
    if (tests.length > 0 && scripts["test:run"]) {
      steps.push({
        label: `${dir}: changed tests`,
        args: ["pnpm", "exec", "vitest", "run", "--passWithNoTests", ...tests],
        dir
      })
    }
  }
  return steps
}

/** @param {string} root */
const readPackageScripts = (root) => (/** @type {string} */ dir) => {
  const file = path.join(root, dir, "package.json")
  return existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")).scripts ?? {}) : {}
}

/**
 * Shared by pre-push (every agent push) and `pnpm pr:ready`. Caches the
 * validated HEAD SHA so push + publish never double-run for the same commit.
 * Force: AGENT_SHIP_GATE_FORCE=1.
 *
 * @param {{ root?: string, force?: boolean, env?: NodeJS.ProcessEnv }} [opts]
 * @returns {Promise<{ status: "cached" | "ok", sha: string | null }>}
 */
export const runAgentShipGate = async (opts = {}) => {
  const root = opts.root ?? process.cwd()
  const env = withRepoBin(root, opts.env ?? process.env)
  const force = opts.force === true || isShipGateForce(env)
  const headSha = readHeadSha(root)

  if (!isWorktreeClean(root)) {
    console.error("agent ship-gate: worktree is dirty — commit the changes, then push again")
    process.exit(1)
  }

  if (!force && headSha && isShipGateShaCached(headSha, readShipGateCache(root))) {
    console.error(
      `agent ship-gate: skip — ${headSha.slice(
        0,
        12
      )} already validated (cache .run/agent-ship-gate.json; force with AGENT_SHIP_GATE_FORCE=1)`
    )
    return { status: "cached", sha: headSha }
  }

  for (const step of planShipGate(readChangedFiles(root), readPackageScripts(root))) {
    run(step.label, step.args, { cwd: path.join(root, step.dir), env })
  }

  if (!isWorktreeClean(root)) {
    console.error("agent ship-gate: validation rewrote files — commit the changes, then push again")
    process.exit(1)
  }

  if (headSha) {
    try {
      writeShipGateCache(root, headSha)
      console.error(`agent ship-gate: cached ${headSha.slice(0, 12)} (.run/agent-ship-gate.json)`)
    } catch (error) {
      console.error(`agent ship-gate: could not write cache: ${error?.message ?? error}`)
    }
  }

  console.error("agent ship-gate: ok")
  return { status: "ok", sha: headSha }
}

const thisFile = fileURLToPath(import.meta.url)
const invokedAs = process.argv[1] ? path.resolve(process.argv[1]) : ""

if (invokedAs === thisFile) {
  if (!isCodingAgent()) process.exit(0)

  // No PR-state lookup: the gate runs on every push, so what `gh` would say
  // cannot change the outcome.
  await runAgentShipGate({ root: process.cwd() })
  process.exit(0)
}
