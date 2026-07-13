"use client";

import { useWorkspace } from "@/contexts/WorkspaceContext";
import { formatIDR } from "@/lib/utils";
import { DESK_MAP, CHAIR_MAP, ACCESSORY_MAP, ADDON_MAP } from "@/lib/catalogue";
import type { DeskVariant, ChairVariant, AccessoryId, AddOnId, RentalDuration } from "@/types/workspace";

export default function CheckoutPanel() {
  const {
    pricing,
    duration,
    setDuration,
    selectDesk,
    selectChair,
    toggleAccessory,
    toggleAddon,
    totalItemCount,
  } = useWorkspace();

  // Helper to remove any item directly from the summary panel list
  const handleRemoveItem = (id: string) => {
    if (DESK_MAP[id]) {
      selectDesk(null);
    } else if (CHAIR_MAP[id]) {
      selectChair(null);
    } else if (ACCESSORY_MAP[id]) {
      toggleAccessory(id as AccessoryId);
    } else if (ADDON_MAP[id]) {
      toggleAddon(id as AddOnId);
    }
  };

  const hasItems = pricing.items.length > 0;

  return (
    <div className="flex flex-col h-full animate-fade-in" style={{ padding: "16px 14px" }}>
      {/* Panel header */}
      <div
        className="flex items-center justify-between"
        style={{ marginBottom: "16px", paddingBottom: "14px", borderBottom: "1px solid var(--brand-600)" }}
      >
        <span style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-primary)" }}>
          Your Setup
        </span>
        <span
          className="rounded-md transition-all duration-300"
          style={{
            padding: "3px 8px",
            fontSize: "10px",
            fontFamily: "var(--font-mono)",
            fontWeight: 600,
            background: hasItems ? "var(--accent-primary)" : "var(--brand-700)",
            border: "1px solid var(--brand-600)",
            color: hasItems ? "#ffffff" : "var(--text-muted)",
          }}
        >
          {totalItemCount} {totalItemCount === 1 ? "item" : "items"}
        </span>
      </div>

      {/* Duration Selector Toggle */}
      <div
        className="flex rounded-lg overflow-hidden"
        style={{
          border: "1px solid var(--brand-600)",
          marginBottom: "16px",
          background: "var(--brand-700)",
        }}
      >
        {(["day", "week", "month"] as RentalDuration[]).map((d) => {
          const label = d === "day" ? "Daily" : d === "week" ? "Weekly" : "Monthly";
          const isActive = duration === d;
          return (
            <button
              key={d}
              onClick={() => setDuration(d)}
              className="flex-1 flex items-center justify-center font-semibold transition-all duration-200 cursor-pointer"
              style={{
                padding: "7px 0",
                fontSize: "11px",
                color: isActive ? "#ffffff" : "var(--text-secondary)",
                background: isActive ? "var(--accent-primary)" : "transparent",
                borderRight: d !== "month" ? "1px solid var(--brand-600)" : "none",
                outline: "none",
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Dynamic line-item list */}
      <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-2.5">
        {hasItems ? (
          pricing.items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-2.5 p-2.5 rounded-lg border transition-all duration-200"
              style={{
                background: "var(--brand-700)",
                borderColor: "var(--brand-600)",
              }}
            >
              {/* Item emoji badge */}
              <div
                className="flex items-center justify-center rounded shrink-0 border"
                style={{
                  width: "30px",
                  height: "30px",
                  fontSize: "14px",
                  background: "#ffffff",
                  borderColor: "var(--brand-600)",
                }}
              >
                {item.emoji}
              </div>

              {/* Details info */}
              <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                <span
                  className="truncate"
                  style={{
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "var(--text-primary)",
                  }}
                >
                  {item.name}
                </span>
                <span
                  style={{
                    fontSize: "10px",
                    color: "var(--text-muted)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {formatIDR(item.unitPrice)}
                </span>
              </div>

              {/* Remove item button */}
              <button
                onClick={() => handleRemoveItem(item.id)}
                className="flex items-center justify-center text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded transition-all duration-150 cursor-pointer shrink-0"
                style={{
                  width: "20px",
                  height: "20px",
                  fontSize: "10px",
                  border: "1px solid transparent",
                }}
                title="Remove item"
                aria-label={`Remove ${item.name}`}
              >
                ✕
              </button>
            </div>
          ))
        ) : (
          /* Empty Setup Placeholder */
          <div
            className="flex-1 flex flex-col items-center justify-center rounded-xl"
            style={{
              border: "1px dashed var(--brand-600)",
              background: "var(--brand-700)",
              gap: "10px",
              minHeight: "180px",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                border: "1px solid var(--brand-600)",
                background: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
              }}
            >
              🌴
            </div>
            <div className="text-center" style={{ padding: "0 12px" }}>
              <p style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-primary)" }}>
                Your setup is empty
              </p>
              <p style={{ fontSize: "10px", color: "var(--text-muted)", lineHeight: 1.5, marginTop: "4px" }}>
                Select a desk, chair, or accessories from the selector panel.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Divider */}
      <div style={{ height: "1px", background: "var(--brand-600)", margin: "16px 0" }} />

      {/* Pricing Summary calculations */}
      <div className="flex flex-col gap-2.5" style={{ marginBottom: "16px" }}>
        {/* Subtotal */}
        <div className="flex items-center justify-between">
          <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>Subtotal</span>
          <span
            style={{
              fontSize: "12px",
              color: "var(--text-primary)",
              fontFamily: "var(--font-mono)",
            }}
          >
            {hasItems ? formatIDR(pricing.subtotal) : "—"}
          </span>
        </div>

        {/* Discount (if active) */}
        {pricing.discount > 0 && (
          <div className="flex items-center justify-between animate-fade-in">
            <div className="flex items-center gap-1.5">
              <span style={{ fontSize: "12px", color: "var(--accent-primary)", fontWeight: 600 }}>Discount</span>
              <span
                className="rounded text-[8px] font-bold px-1 py-0.5 uppercase tracking-wider font-mono shrink-0"
                style={{
                  background: "rgba(5, 150, 105, 0.1)",
                  color: "var(--accent-primary)",
                  border: "1px solid rgba(5, 150, 105, 0.15)",
                }}
              >
                {pricing.discountLabel.replace(" bundle discount", "")}
              </span>
            </div>
            <span
              style={{
                fontSize: "12px",
                color: "var(--accent-primary)",
                fontFamily: "var(--font-mono)",
                fontWeight: 600,
              }}
            >
              -{formatIDR(pricing.discount)}
            </span>
          </div>
        )}

        {/* Total Rent rate */}
        <div className="flex items-center justify-between" style={{ marginTop: "4px" }}>
          <span style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-primary)" }}>
            Total Rent
          </span>
          <span
            style={{
              fontSize: "16px",
              fontWeight: 800,
              fontFamily: "var(--font-mono)",
              color: "var(--text-primary)",
            }}
          >
            {formatIDR(pricing.total)}
            <span style={{ fontSize: "10px", fontWeight: 500, color: "var(--text-muted)" }}>
              /{duration === "day" ? "day" : duration === "week" ? "wk" : "mo"}
            </span>
          </span>
        </div>
      </div>

      {/* Checkout Rent Action Button */}
      <button
        className="w-full btn-primary cursor-pointer"
        disabled={!hasItems}
        style={{
          opacity: hasItems ? 1 : 0.4,
          cursor: hasItems ? "pointer" : "not-allowed",
        }}
      >
        Rent Setup Now →
      </button>

      <p
        style={{
          marginTop: "12px",
          fontSize: "10px",
          color: "var(--text-muted)",
          textAlign: "center",
          fontFamily: "var(--font-mono)",
        }}
      >
        Free delivery & setup across Bali 🌴
      </p>
    </div>
  );
}
