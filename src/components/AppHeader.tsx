"use client";

import { useWorkspace } from "@/contexts/WorkspaceContext";

export default function AppHeader() {
  const { totalItemCount, clearAll } = useWorkspace();

  return (
    <header className="relative z-20 flex items-center justify-between px-6 py-4 border-b border-border-glass-strong shrink-0">
      {/* ── Left: Brand ── */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-9 h-9 rounded-xl bg-accent-primary flex items-center justify-center glow-violet">
            <span className="text-white font-bold text-sm font-mono">M</span>
          </div>
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent-tertiary rounded-full border-2 border-brand-900 animate-pulse-glow" />
        </div>
        <div className="flex flex-col -gap-1">
          <span className="text-text-primary font-bold text-base leading-tight tracking-tight">
            monis<span className="gradient-text-violet">.rent</span>
          </span>
          <span className="text-text-muted text-[10px] font-mono uppercase tracking-widest leading-tight">
            Workspace Designer
          </span>
        </div>
      </div>

      {/* ── Center: Title ── */}
      <div className="hidden md:block text-center">
        <p className="text-text-secondary text-sm font-medium">
          Build your perfect remote office — delivered in{" "}
          <span className="gradient-text-warm font-semibold">Bali 🌴</span>
        </p>
      </div>

      {/* ── Right: Actions ── */}
      <div className="flex items-center gap-3">
        {totalItemCount > 0 && (
          <button
            onClick={clearAll}
            className="btn-ghost text-xs py-2 px-3 text-text-muted hover:text-accent-secondary transition-colors"
            aria-label="Clear all selections"
          >
            ✕ Clear all
          </button>
        )}
        <div className="glass rounded-xl px-3 py-2 flex items-center gap-2">
          <span className="text-text-muted text-xs font-mono">Items</span>
          <span
            key={totalItemCount}
            className="w-6 h-6 rounded-lg bg-accent-primary flex items-center justify-center text-white text-xs font-bold animate-badge-pop"
          >
            {totalItemCount}
          </span>
        </div>
      </div>
    </header>
  );
}
