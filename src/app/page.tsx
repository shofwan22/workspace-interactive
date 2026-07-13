import { WorkspaceProvider } from "@/contexts/WorkspaceContext";
import AppHeader from "@/components/AppHeader";
import WorkspaceCanvas from "@/components/canvas/WorkspaceCanvas";
import SidebarSelector from "@/components/sidebar/SidebarSelector";
import CheckoutPanel from "@/components/checkout/CheckoutPanel";
import AddOnZones from "@/components/canvas/AddOnZones";

export default function Home() {
  return (
    <WorkspaceProvider>
      <div className="mesh-bg min-h-screen lg:h-full flex flex-col">
        <AppHeader />

        {/* 
          Outer layout main:
          - Mobile: column layout, scrolls naturally.
          - Desktop (lg): side-by-side row, screen fits exactly, columns scroll internally.
        */}
        <main className="flex flex-col lg:flex-row flex-1 lg:overflow-hidden">
          
          {/* ── Col 1: Equipment Sidebar ────────────────────────
              Mobile: Stacks second (order-2), heights expand naturally.
              Desktop: Left panel (order-1), fixed width, height fills viewport.
          */}
          <aside
            id="equipment-sidebar"
            className="w-full lg:w-[272px] shrink-0 order-2 lg:order-1 border-b lg:border-b-0 lg:border-r border-[var(--brand-600)] lg:h-full lg:overflow-y-auto animate-slide-in-up"
            style={{
              animationDelay: "0.05s",
              background: "#ffffff",
            }}
            aria-label="Equipment selector"
          >
            <SidebarSelector />
          </aside>

          {/* ── Col 2: Canvas (Desktop Canvas + Desktop AddOnZones) ───
              Mobile: Stacks first (order-1) so the canvas is immediately visible.
              Desktop: Center panel (order-2), expands to fill the middle space.
          */}
          <section
            id="workspace-canvas"
            className="flex-1 flex flex-col order-1 lg:order-2 lg:h-full lg:overflow-y-auto animate-slide-in-up"
            style={{ animationDelay: "0.1s", background: "var(--brand-900)" }}
            aria-label="Workspace visual preview"
          >
            {/* Canvas Box: Responsive height */}
            <div
              className="w-full h-[480px] lg:h-[calc(100svh-56px-16px)] min-h-[420px] flex-shrink-0"
            >
              <WorkspaceCanvas />
            </div>
            
            {/* Add-on zones strip: Visible on desktop only inside this column */}
            <div className="hidden lg:block flex-shrink-0">
              <AddOnZones />
            </div>
          </section>

          {/* ── Mobile Only Lifestyle Add-ons ───────────────────
              Mobile: Stacks third (order-3) right after the Equipment Selector.
              Desktop: Hidden (handled inside Col 2).
          */}
          <div className="block lg:hidden order-3 flex-shrink-0">
            <AddOnZones />
          </div>

          {/* ── Col 3: Summary & Checkout ───────────────────────
              Mobile: Stacks fourth (order-4) wrapping up the bottom.
              Desktop: Right panel (order-3), fixed width, height fills viewport.
          */}
          <aside
            id="checkout-panel"
            className="w-full lg:w-[304px] shrink-0 order-4 border-t lg:border-t-0 lg:border-l border-[var(--brand-600)] lg:h-full lg:overflow-y-auto animate-slide-in-right"
            style={{
              animationDelay: "0.15s",
              background: "#ffffff",
            }}
            aria-label="Pricing summary and checkout"
          >
            <CheckoutPanel />
          </aside>
          
        </main>
      </div>
    </WorkspaceProvider>
  );
}
