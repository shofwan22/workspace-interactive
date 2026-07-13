import { WorkspaceProvider } from "@/contexts/WorkspaceContext";
import AppHeader from "@/components/AppHeader";
import WorkspaceCanvas from "@/components/canvas/WorkspaceCanvas";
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
            <SidebarPlaceholder />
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
            <CheckoutPlaceholder />
          </aside>
        </main>
      </div>
    </WorkspaceProvider>
  );
}

/* ─────────────────────────────────────────────────────────────────
   SIDEBAR PLACEHOLDER — structured dashboard slot look
   ───────────────────────────────────────────────────────────────── */
function SidebarPlaceholder() {
  const sections = [
    {
      label: "Desks",
      dot: "#059669",
      items: [
        { name: "Standing Desk",  price: "Rp 150k/day", icon: "↕" },
        { name: "Standard Desk",  price: "Rp 80k/day",  icon: "─" },
        { name: "L-Shaped Desk",  price: "Rp 120k/day", icon: "⌐" },
      ],
    },
    {
      label: "Chairs",
      dot: "#d97706",
      items: [
        { name: "Ergonomic Chair", price: "Rp 100k/day", icon: "○" },
        { name: "Gaming Chair",    price: "Rp 90k/day",  icon: "◉" },
        { name: "Active Stool",    price: "Rp 60k/day",  icon: "◎" },
      ],
    },
    {
      label: "Accessories",
      dot: "#0d9488",
      items: [
        { name: "27\" 4K Monitor",      price: "Rp 120k/day", icon: "▭" },
        { name: "Mechanical Keyboard",  price: "Rp 40k/day",  icon: "⌨" },
        { name: "USB-C Hub",            price: "Rp 30k/day",  icon: "⊡" },
        { name: "+ 11 more items…",     price: "",            icon: "…" },
      ],
    },
  ];

  return (
    <div className="flex flex-col h-full" style={{ padding: "16px 12px" }}>
      {/* Panel header */}
      <div
        className="flex items-center gap-2"
        style={{ marginBottom: "20px", paddingBottom: "14px", borderBottom: "1px solid var(--brand-600)" }}
      >
        <span className="section-label">Equipment Selector</span>
      </div>

      <div className="flex flex-col gap-5 flex-1">
        {sections.map((section) => (
          <div key={section.label} className="flex flex-col gap-2">
            {/* Section label */}
            <div className="flex items-center gap-2" style={{ marginBottom: "4px" }}>
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: section.dot, flexShrink: 0 }}
              />
              <span className="section-label">{section.label}</span>
            </div>

            {/* Slot cards */}
            {section.items.map((item, i) => (
              <div key={i} className="item-slot">
                {/* Icon slot */}
                <div
                  className="flex items-center justify-center rounded shrink-0"
                  style={{
                    width: "32px",
                    height: "32px",
                    border: "1px solid var(--brand-600)",
                    background: "#fff",
                    color: "var(--text-muted)",
                    fontSize: "14px",
                    borderRadius: "7px",
                  }}
                >
                  {item.icon}
                </div>

                {/* Text content */}
                <div className="flex flex-col flex-1 min-w-0" style={{ gap: "2px" }}>
                  <span
                    className="truncate"
                    style={{
                      fontSize: "12px",
                      fontWeight: 600,
                      color: "var(--text-primary)",
                    }}
                  >
                    {item.name}
                  </span>
                  {item.price && (
                    <span
                      style={{
                        fontSize: "10px",
                        color: "var(--text-muted)",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      {item.price}
                    </span>
                  )}
                </div>

                {/* Add indicator */}
                {item.price && (
                  <div
                    className="flex items-center justify-center rounded shrink-0"
                    style={{
                      width: "20px",
                      height: "20px",
                      border: "1px solid var(--brand-600)",
                      color: "var(--text-muted)",
                      fontSize: "11px",
                      borderRadius: "5px",
                    }}
                  >
                    +
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Footer note */}
      <div
        className="flex items-center justify-center gap-2 rounded-lg"
        style={{
          marginTop: "16px",
          padding: "10px",
          background: "rgba(5,150,105,0.05)",
          border: "1px solid rgba(5,150,105,0.15)",
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full animate-pulse-glow"
          style={{ background: "var(--accent-primary)", flexShrink: 0 }}
        />
        <span style={{ fontSize: "10px", color: "var(--accent-primary)", fontFamily: "var(--font-mono)", fontWeight: 600 }}>
          Full selector — Step 3
        </span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   CHECKOUT PLACEHOLDER — structured pricing panel
   ───────────────────────────────────────────────────────────────── */
function CheckoutPlaceholder() {
  return (
    <div className="flex flex-col h-full" style={{ padding: "16px 14px" }}>
      {/* Panel header */}
      <div
        className="flex items-center justify-between"
        style={{ marginBottom: "16px", paddingBottom: "14px", borderBottom: "1px solid var(--brand-600)" }}
      >
        <span style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-primary)" }}>
          Your Setup
        </span>
        <span
          className="rounded-md"
          style={{
            padding: "3px 8px",
            fontSize: "10px",
            fontFamily: "var(--font-mono)",
            fontWeight: 600,
            background: "var(--brand-700)",
            border: "1px solid var(--brand-600)",
            color: "var(--text-muted)",
          }}
        >
          0 items
        </span>
      </div>

      {/* Duration toggle */}
      <div
        className="flex rounded-lg overflow-hidden"
        style={{
          border: "1px solid var(--brand-600)",
          marginBottom: "20px",
          background: "var(--brand-700)",
        }}
      >
        {["Daily", "Weekly", "Monthly"].map((label, i) => (
          <div
            key={label}
            className="flex-1 flex items-center justify-center"
            style={{
              padding: "7px 0",
              fontSize: "11px",
              fontWeight: i === 0 ? 700 : 500,
              color: i === 0 ? "#fff" : "var(--text-secondary)",
              background: i === 0 ? "var(--accent-primary)" : "transparent",
              borderRight: i < 2 ? "1px solid var(--brand-600)" : "none",
              cursor: "pointer",
              transition: "all 0.15s ease",
            }}
          >
            {label}
          </div>
        ))}
      </div>

      {/* Empty cart state */}
      <div
        className="flex-1 flex flex-col items-center justify-center rounded-xl"
        style={{
          border: "1px dashed var(--brand-600)",
          background: "var(--brand-700)",
          gap: "10px",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "10px",
            border: "1px solid var(--brand-600)",
            background: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "18px",
          }}
        >
          🛒
        </div>
        <p style={{ fontSize: "12px", color: "var(--text-muted)", textAlign: "center", lineHeight: 1.6 }}>
          Select equipment from<br />the sidebar to begin
        </p>
      </div>

      {/* Divider */}
      <div style={{ height: "1px", background: "var(--brand-600)", margin: "16px 0" }} />

      {/* Total rows */}
      <div className="flex flex-col gap-2.5" style={{ marginBottom: "16px" }}>
        {[
          { label: "Subtotal", value: "—",    bold: false },
          { label: "Discount", value: "—",    bold: false },
          { label: "Total",    value: "Rp 0", bold: true  },
        ].map(({ label, value, bold }) => (
          <div key={label} className="flex items-center justify-between">
            <span style={{
              fontSize: bold ? "13px" : "12px",
              fontWeight: bold ? 700 : 400,
              color: bold ? "var(--text-primary)" : "var(--text-secondary)",
            }}>
              {label}
            </span>
            <span style={{
              fontSize: bold ? "16px" : "12px",
              fontWeight: bold ? 800 : 400,
              fontFamily: "var(--font-mono)",
              color: bold ? "var(--text-primary)" : "var(--text-muted)",
            }}>
              {value}
            </span>
          </div>
        ))}
      </div>

      {/* CTA — bold zinc-900 */}
      <button
        className="w-full btn-primary"
        disabled
        style={{ opacity: 0.4, cursor: "not-allowed" }}
      >
        Rent Setup Now →
      </button>

      <p style={{
        marginTop: "12px",
        fontSize: "10px",
        color: "var(--text-muted)",
        textAlign: "center",
        fontFamily: "var(--font-mono)",
      }}>
        Live pricing — Step 4
      </p>
    </div>
  );
}
