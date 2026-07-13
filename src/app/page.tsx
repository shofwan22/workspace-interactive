import { WorkspaceProvider } from "@/contexts/WorkspaceContext";
import AppHeader from "@/components/AppHeader";

/**
 * Root page — three-column builder layout:
 *   [Sidebar: Equipment Selector] | [Canvas: Workspace Preview] | [Panel: Summary & Checkout]
 *
 * Each column will be populated in Steps 2–4. For Step 1, we render
 * labeled placeholder zones so the layout is fully visible and testable.
 */
export default function Home() {
  return (
    <WorkspaceProvider>
      {/* Full-screen gradient mesh background */}
      <div className="mesh-bg h-full flex flex-col overflow-hidden">
        {/* ── Top Navigation ──────────────────────────────────── */}
        <AppHeader />

        {/* ── Main Three-Column Layout ──────────────────────── */}
        <main className="flex flex-1 overflow-hidden">
          {/* ── Column 1: Equipment Sidebar (280px fixed) ─────── */}
          <aside
            id="equipment-sidebar"
            className="w-[280px] shrink-0 glass border-r border-border-glass overflow-y-auto animate-slide-in-up"
            style={{ animationDelay: "0.05s" }}
            aria-label="Equipment selector"
          >
            <SidebarPlaceholder />
          </aside>

          {/* ── Column 2: Workspace Canvas (flex-1, center) ────── */}
          <section
            id="workspace-canvas"
            className="flex-1 flex flex-col items-center justify-center relative overflow-hidden animate-slide-in-up"
            style={{ animationDelay: "0.12s" }}
            aria-label="Workspace visual preview"
          >
            <CanvasPlaceholder />
          </section>

          {/* ── Column 3: Summary & Checkout (320px fixed) ─────── */}
          <aside
            id="checkout-panel"
            className="w-[320px] shrink-0 glass border-l border-border-glass overflow-y-auto animate-slide-in-right"
            style={{ animationDelay: "0.18s" }}
            aria-label="Pricing summary and checkout"
          >
            <CheckoutPlaceholder />
          </aside>
        </main>
      </div>
    </WorkspaceProvider>
  );
}

// ─── Step 1 placeholder components ───────────────────────────────
// These will be replaced in Steps 2–4.

function SidebarPlaceholder() {
  return (
    <div className="flex flex-col gap-6 p-5 h-full">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-accent-primary animate-pulse-glow" />
        <span className="text-text-muted text-xs font-mono uppercase tracking-wider">Equipment Selector</span>
      </div>

      {["Desks", "Chairs", "Accessories"].map((label, i) => (
        <div key={label} className="flex flex-col gap-2">
          <span className="text-text-secondary text-xs font-semibold uppercase tracking-wider px-1">
            {label}
          </span>
          {[0, 1, 2].map((j) => (
            <div
              key={j}
              className="h-16 rounded-xl bg-surface-glass border border-border-glass animate-pulse"
              style={{ animationDelay: `${(i * 3 + j) * 0.08}s`, opacity: 0.6 - j * 0.15 }}
            />
          ))}
        </div>
      ))}

      <p className="mt-auto text-center text-text-muted text-xs font-mono">
        ← Step 3 will populate this
      </p>
    </div>
  );
}

function CanvasPlaceholder() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 p-8 w-full h-full">
      {/* Decorative ambient rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-96 h-96 rounded-full border border-accent-primary/10 animate-spin-slow" />
        <div className="absolute w-72 h-72 rounded-full border border-accent-secondary/10 animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "12s" }} />
        <div className="absolute w-48 h-48 rounded-full border border-accent-tertiary/10 animate-spin-slow" style={{ animationDuration: "6s" }} />
      </div>

      {/* Placeholder furniture silhouette */}
      <div className="relative z-10 flex flex-col items-center gap-4 animate-float">
        <div className="text-8xl select-none filter drop-shadow-[0_0_30px_rgba(124,94,245,0.4)]">
          🏠
        </div>
        <div className="glass rounded-2xl px-6 py-4 text-center max-w-sm">
          <p className="text-text-primary font-semibold text-lg leading-tight">
            Your workspace preview
          </p>
          <p className="text-text-muted text-sm mt-1">
            Selecting items from the sidebar will render them here as an interactive isometric scene.
          </p>
          <p className="text-text-muted/60 text-xs mt-3 font-mono">← Step 2 builds this canvas</p>
        </div>
      </div>

      {/* Grid dots background */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #a78bfa 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
    </div>
  );
}

function CheckoutPlaceholder() {
  return (
    <div className="flex flex-col gap-5 p-5 h-full">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-accent-secondary animate-pulse-glow" />
        <span className="text-text-muted text-xs font-mono uppercase tracking-wider">Summary</span>
      </div>

      {/* Duration toggle placeholder */}
      <div className="h-12 rounded-xl bg-surface-glass border border-border-glass animate-pulse" />

      {/* Line items placeholder */}
      <div className="flex flex-col gap-2 flex-1">
        {[0.9, 0.7, 0.5, 0.35].map((opacity, i) => (
          <div
            key={i}
            className="h-14 rounded-xl bg-surface-glass border border-border-glass animate-pulse"
            style={{ opacity, animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>

      <div className="divider" />

      {/* Total placeholder */}
      <div className="h-20 rounded-xl bg-surface-glass border border-border-glass animate-pulse" />

      {/* CTA placeholder */}
      <div className="h-12 rounded-xl bg-accent-primary/30 border border-accent-primary/40 animate-pulse" />

      <p className="text-center text-text-muted text-xs font-mono">
        ← Step 4 will populate this
      </p>
    </div>
  );
}
