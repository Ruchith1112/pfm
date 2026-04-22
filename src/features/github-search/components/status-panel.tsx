import type { ReactNode } from "react";

type StatusPanelProps = {
  title: string;
  description: string;
  action?: ReactNode;
  /** Visual tone for the message surface */
  variant?: "neutral" | "error" | "warning";
};

const variantClass: Record<
  NonNullable<StatusPanelProps["variant"]>,
  string
> = {
  neutral:
    "border-zinc-200 bg-zinc-50/80 dark:border-zinc-800 dark:bg-zinc-900/50",
  error: "border-red-200 bg-red-50/90 dark:border-red-900/60 dark:bg-red-950/30",
  warning:
    "border-amber-200 bg-amber-50/80 dark:border-amber-900/50 dark:bg-amber-950/20",
};

export function StatusPanel({
  title,
  description,
  action,
  variant = "neutral",
}: StatusPanelProps) {
  return (
    <div
      className={`rounded-2xl border px-5 py-4 ${variantClass[variant]}`}
      role="alert"
    >
      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
        {title}
      </p>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{description}</p>
      {action ? <div className="mt-4 flex flex-wrap gap-2">{action}</div> : null}
    </div>
  );
}
