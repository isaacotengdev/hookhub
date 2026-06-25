import { HookGrid } from "@/components/HookGrid";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 text-zinc-900">
      <header className="border-b border-zinc-200 bg-white px-6 py-5">
        <div className="mx-auto max-w-6xl">
          <span className="text-xl font-bold text-violet-600">HookHub</span>
          <p className="mt-0.5 text-sm text-zinc-500">
            Community-curated directory of open-source Claude Code hooks
          </p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
        <HookGrid />
      </main>

      <footer className="border-t border-zinc-200 px-6 py-5 text-center text-sm text-zinc-500">
        <a
          href="https://github.com/hesreallyhim/awesome-claude-code"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-violet-600"
        >
          Contribute on GitHub →
        </a>
      </footer>
    </div>
  );
}
