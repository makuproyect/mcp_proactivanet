/**
 * Versión en ejecución (commit de git) y comprobación de si GitHub tiene commits más recientes.
 *
 * El commit local se lee UNA VEZ (con `git`, si está disponible) porque refleja lo que este
 * proceso tiene cargado; no cambia hasta reiniciar. Si no hay `.git` (p. ej. imagen Docker sin el
 * repo) o no hay binario `git`, se informa como desconocido en vez de fallar.
 *
 * El commit remoto se consulta a la API pública de GitHub (sin autenticación) y se cachea
 * REMOTE_TTL_MS para no golpearla en cada carga del dashboard ni agotar su límite de 60/hora.
 * Nunca lanza: cualquier fallo (sin red, repo privado, límite de la API) deja remote=null.
 */

import { execFileSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export interface CommitInfo {
  readonly sha: string;
  readonly shortSha: string;
  readonly date: string;
  readonly subject: string;
}

export interface VersionStatus {
  readonly local: CommitInfo | null;
  readonly localBranch: string | null;
  readonly remote: (CommitInfo & { readonly branch: string }) | null;
  readonly repo: string | null;
  readonly upToDate: boolean | null;
  readonly checkedAt: number | null;
  readonly error: string | null;
}

// dist/metrics/version-info.js (y src/metrics/version-info.ts) están ambos a dos niveles de la raíz.
const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const REMOTE_TTL_MS = 5 * 60 * 1000;
const GITHUB_TIMEOUT_MS = 4000;

function git(args: readonly string[]): string | null {
  try {
    return execFileSync("git", args, { cwd: REPO_ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }
}

let localCache: { commit: CommitInfo | null; branch: string | null; repo: string | null } | undefined;

/** Commit, rama y repo (owner/name) de origin que este proceso tiene cargados. Memoizado. */
function readLocal(): { commit: CommitInfo | null; branch: string | null; repo: string | null } {
  if (localCache) return localCache;
  const SEP = "\u001f";
  const log = git(["log", "-1", `--format=%H${SEP}%h${SEP}%cI${SEP}%s`]);
  const commit = log
    ? ((parts: readonly string[]): CommitInfo => ({
        sha: parts[0] ?? "",
        shortSha: parts[1] ?? "",
        date: parts[2] ?? "",
        subject: parts[3] ?? "",
      }))(log.split(SEP))
    : null;
  const branchRaw = git(["rev-parse", "--abbrev-ref", "HEAD"]);
  const branch = branchRaw && branchRaw !== "HEAD" ? branchRaw : null; // HEAD = detached, sin rama fiable
  const remoteUrl = git(["remote", "get-url", "origin"]);
  const repoMatch = remoteUrl ? /github\.com[:/]([^/]+\/[^/.]+?)(?:\.git)?$/i.exec(remoteUrl) : null;
  localCache = { commit, branch, repo: repoMatch?.[1] ?? null };
  return localCache;
}

async function githubJson(path: string): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), GITHUB_TIMEOUT_MS);
  try {
    const res = await fetch(`https://api.github.com${path}`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "mcp-proactivanet-version-check" },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`GitHub respondió ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

interface GithubCommitResponse {
  sha?: string;
  commit?: { author?: { date?: string }; message?: string };
}

/** Rama a comparar: "main" si existe en origin; si no, la rama por defecto del repo (igual que el actualizador). */
async function resolveRemoteBranch(repo: string): Promise<string> {
  try {
    await githubJson(`/repos/${repo}/branches/main`);
    return "main";
  } catch {
    const info = (await githubJson(`/repos/${repo}`)) as { default_branch?: string };
    return info.default_branch ?? "main";
  }
}

let remoteCache: { at: number; repo: string; result: (CommitInfo & { branch: string }) | null; error: string | null } | undefined;

async function readRemote(repo: string): Promise<{ result: (CommitInfo & { branch: string }) | null; error: string | null }> {
  const now = Date.now();
  if (remoteCache && remoteCache.repo === repo && now - remoteCache.at < REMOTE_TTL_MS) {
    return { result: remoteCache.result, error: remoteCache.error };
  }
  try {
    const branch = await resolveRemoteBranch(repo);
    const data = (await githubJson(`/repos/${repo}/commits/${encodeURIComponent(branch)}`)) as GithubCommitResponse;
    if (!data.sha) throw new Error("Respuesta de GitHub sin commit");
    const result: CommitInfo & { branch: string } = {
      sha: data.sha,
      shortSha: data.sha.slice(0, 7),
      date: data.commit?.author?.date ?? "",
      subject: (data.commit?.message ?? "").split("\n")[0] ?? "",
      branch,
    };
    remoteCache = { at: now, repo, result, error: null };
    return { result, error: null };
  } catch (err) {
    const error = err instanceof Error ? err.message : String(err);
    remoteCache = { at: now, repo, result: null, error };
    return { result: null, error };
  }
}

/** Estado de versión para el dashboard: commit en ejecución, el más reciente en GitHub y si coinciden. */
export async function getVersionStatus(): Promise<VersionStatus> {
  const { commit, branch, repo } = readLocal();
  if (!repo) {
    return {
      local: commit,
      localBranch: branch,
      remote: null,
      repo: null,
      upToDate: null,
      checkedAt: null,
      error: commit ? "No se encontró un remoto de GitHub (origin) para comprobar actualizaciones." : "No se encontró información de git en este despliegue.",
    };
  }
  const { result, error } = await readRemote(repo);
  return {
    local: commit,
    localBranch: branch,
    remote: result,
    repo,
    upToDate: commit && result ? commit.sha === result.sha : null,
    checkedAt: remoteCache?.at ?? null,
    error,
  };
}
