import { WorkspaceProvider } from "@/contexts/WorkspaceContext";
import AppHeader from "@/components/AppHeader";
import WorkspaceCanvas from "@/components/canvas/WorkspaceCanvas";
import SidebarSelector from "@/components/sidebar/SidebarSelector";
import CheckoutPanel from "@/components/checkout/CheckoutPanel";
import AddOnZones from "@/components/canvas/AddOnZones";

export default function Home() {
  return (
    <WorkspaceProvider>
      <div className="mesh-bg h-full flex flex-col overflow-hidden">
        <AppHeader />

        <main className="flex flex-1 overflow-hidden">
          {/* ── Col 1: Equipment Sidebar ──────────────────────── */}
          <aside
            id="equipment-sidebar"
            className="w-[272px] shrink-0 overflow-y-auto animate-slide-in-up"
            style={{
              animationDelay: "0.05s",
              background: "#ffffff",
              borderRight: "1px solid var(--brand-600)",
            }}
            aria-label="Equipment selector"
          >
            <SidebarSelector />
          </aside>

          {/* ── Col 2: Canvas + Add-On Zones ─────────────────── */}
          <section
            id="workspace-canvas"
            className="flex-1 flex flex-col overflow-y-auto animate-slide-in-up"
            style={{ animationDelay: "0.1s", background: "var(--brand-900)" }}
            aria-label="Workspace visual preview"
          >
            <div
              className="flex-shrink-0"
              style={{ minHeight: "460px", height: "calc(100svh - 56px - 16px)" }}
            >
              <WorkspaceCanvas />
            </div>
            <div className="flex-shrink-0">
              <AddOnZones />
            </div>
          </section>

          {/* ── Col 3: Summary & Checkout ─────────────────────── */}
          <aside
            id="checkout-panel"
            className="w-[304px] shrink-0 overflow-y-auto animate-slide-in-right"
            style={{
              animationDelay: "0.15s",
              background: "#ffffff",
              borderLeft: "1px solid var(--brand-600)",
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
