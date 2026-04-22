import type { GitHubUser } from "@/lib/github";
import Image from "next/image";

type UserProfileProps = {
  user: GitHubUser;
};

const displayName = (user: GitHubUser) =>
  user.name?.trim() || user.login;

const bioText = (user: GitHubUser) => {
  const s = user.bio?.trim();
  return s ? s : "No bio on profile.";
};

export function UserProfile({ user }: UserProfileProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <a
          href={user.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0"
        >
          <Image
            className="rounded-2xl border border-zinc-200 dark:border-zinc-700"
            src={user.avatar_url}
            alt={`${user.login} avatar`}
            width={100}
            height={100}
            priority
          />
        </a>
        <div className="min-w-0 flex-1 space-y-2">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              {displayName(user)}
            </h2>
            {user.name ? (
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                @{user.login} ·{" "}
                <a
                  className="font-medium text-zinc-700 hover:underline dark:text-zinc-300"
                  href={user.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on GitHub
                </a>
              </p>
            ) : (
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                <a
                  className="font-medium text-zinc-700 hover:underline dark:text-zinc-300"
                  href={user.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @{user.login} on GitHub
                </a>
              </p>
            )}
          </div>
          <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-300">
            {bioText(user)}
          </p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            <span className="font-semibold text-zinc-800 dark:text-zinc-200">
              {user.followers.toLocaleString()}
            </span>{" "}
            {user.followers === 1 ? "follower" : "followers"}
          </p>
        </div>
      </div>
    </div>
  );
}
