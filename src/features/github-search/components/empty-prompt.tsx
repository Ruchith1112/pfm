type EmptyPromptProps = {
  title: string;
  description: string;
};

/**
 * Shown before the user has searched: meaningful empty / onboarding state.
 */
export function EmptyPrompt({ title, description }: EmptyPromptProps) {
  return (
    <div className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/50 px-6 py-10 text-center dark:border-zinc-800 dark:bg-zinc-950/40">
      <p className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
        {title}
      </p>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{description}</p>
    </div>
  );
}
