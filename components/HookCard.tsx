import type { Hook } from "@/lib/hooks";
import { categoryMeta } from "@/lib/categories";

export function HookCard({ hook }: { hook: Hook }) {
  const meta = categoryMeta[hook.category];

  return (
    <article className="flex flex-col gap-3 rounded-xl bg-white border border-zinc-200 p-5 shadow-sm">
      <span
        className={`self-start rounded-full px-2.5 py-0.5 text-xs font-medium ${meta.bg} ${meta.text}`}
      >
        {meta.label}
      </span>

      <div className="flex flex-col gap-1.5 flex-1">
        <h2 className="text-sm font-semibold text-zinc-900">{hook.name}</h2>
        <p className="text-sm text-zinc-500 line-clamp-2">{hook.description}</p>
      </div>

      <div className="flex items-center justify-between gap-2 pt-1">
        {hook.event ? (
          <span className="rounded bg-zinc-100 px-2 py-0.5 text-xs font-mono text-zinc-500">
            {hook.event}
          </span>
        ) : (
          <span />
        )}
        <a
          href={hook.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${hook.name} on GitHub`}
          className="flex items-center gap-1 rounded-md bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-600 transition-colors hover:bg-violet-500/20 hover:text-violet-700"
        >
          View Repo →
        </a>
      </div>
    </article>
  );
}
