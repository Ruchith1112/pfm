import type { GitHubRepo, GitHubUser, GitHubUserDataResult } from "./types";

const GITHUB_API = "https://api.github.com";
const REPOS_QUERY = "per_page=100&sort=updated";

const jsonHeaders = {
  Accept: "application/vnd.github+json",
} as const;

function pickUser(data: unknown): GitHubUser {
  const o = data as Record<string, unknown>;
  return {
    login: String(o.login ?? ""),
    name: (o.name as string) ?? null,
    bio: (o.bio as string) ?? null,
    avatar_url: String(o.avatar_url ?? ""),
    followers: Number(o.followers ?? 0),
    html_url: String(o.html_url ?? ""),
  };
}

function pickRepos(data: unknown): GitHubRepo[] {
  if (!Array.isArray(data)) return [];
  return data.map((item) => {
    const r = item as Record<string, unknown>;
    return {
      id: Number(r.id ?? 0),
      name: String(r.name ?? ""),
      html_url: String(r.html_url ?? ""),
      description: (r.description as string) ?? null,
      language: (r.language as string) ?? null,
      updated_at: String(r.updated_at ?? ""),
    };
  });
}

/**
 * Fetches public profile and public repositories for a GitHub login in parallel.
 * Uses the real public API (no token): subject to 60 req/hr per IP.
 */
export async function fetchGithubUserData(
  rawUsername: string
): Promise<GitHubUserDataResult> {
  const login = rawUsername.trim();
  if (!login) {
    return { ok: false, error: { type: "notFound" } };
  }

  const encoded = encodeURIComponent(login);
  const userUrl = `${GITHUB_API}/users/${encoded}`;
  const reposUrl = `${GITHUB_API}/users/${encoded}/repos?${REPOS_QUERY}`;

  let userRes: Response;
  let reposRes: Response;
  try {
    [userRes, reposRes] = await Promise.all([
      fetch(userUrl, { headers: jsonHeaders }),
      fetch(reposUrl, { headers: jsonHeaders }),
    ]);
  } catch {
    return { ok: false, error: { type: "http", status: 0 } };
  }

  if (userRes.status === 404) {
    return { ok: false, error: { type: "notFound" } };
  }

  const isRateLimited =
    userRes.status === 403 &&
    userRes.headers.get("X-RateLimit-Remaining") === "0";
  if (isRateLimited) {
    return { ok: false, error: { type: "rateLimited" } };
  }

  if (!userRes.ok) {
    return {
      ok: false,
      error: { type: "http", status: userRes.status, bodySnippet: undefined },
    };
  }

  if (reposRes.status === 404) {
    return { ok: false, error: { type: "notFound" } };
  }

  if (reposRes.status === 403 && reposRes.headers.get("X-RateLimit-Remaining") === "0") {
    return { ok: false, error: { type: "rateLimited" } };
  }

  if (!reposRes.ok) {
    return { ok: false, error: { type: "http", status: reposRes.status } };
  }

  let userJson: unknown;
  let reposJson: unknown;
  try {
    [userJson, reposJson] = await Promise.all([
      userRes.json(),
      reposRes.json(),
    ]);
  } catch {
    return { ok: false, error: { type: "http", status: 0 } };
  }

  return {
    ok: true,
    user: pickUser(userJson),
    repos: pickRepos(reposJson),
  };
}
