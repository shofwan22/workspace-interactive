"use client";

import { useWorkspace } from "@/contexts/WorkspaceContext";
import Image from "next/image";

export default function AppHeader() {
  const { totalItemCount, clearAll } = useWorkspace();

  return (
    <header
      className="relative z-20 flex items-center justify-between shrink-0"
      style={{
        padding: "0 20px",
        height: "56px",
        background: "#ffffff",
        borderBottom: "1px solid var(--brand-600)",
        boxShadow: "0 1px 0 rgba(0,0,0,0.04)",
      }}
    >
      {/* ── Left: Brand ─────────────────────────────────────────── */}
      <div className="flex items-center gap-2.5">
        <Image
          priority
          alt="Monis.rent Logo"
          src="/monis.svg"
          width={100}
          height={100}
          className="w-24 h-auto"
        />
      </div>

      {/* ── Center: Tagline ──────────────────────────────────────── */}
      <div className="hidden md:flex items-center gap-2">
        <span
          className="w-1.5 h-1.5 rounded-full animate-pulse-glow"
          style={{ background: "var(--accent-primary)", flexShrink: 0 }}
        />
        <p style={{ fontSize: "13px", color: "var(--text-secondary)", fontWeight: 500 }}>
          Build your perfect remote office — delivered in{" "}
          <span className="gradient-text-warm" style={{ fontWeight: 700 }}>
            Bali 🌴
          </span>
        </p>
      </div>

      {/* ── Right: Actions ───────────────────────────────────────── */}
      <div className="flex items-center gap-2">
        {totalItemCount > 0 && (
          <button
            onClick={clearAll}
            className="btn-ghost"
            style={{ padding: "5px 10px", fontSize: "11px" }}
            aria-label="Clear all selections"
          >
            ✕ Clear all
          </button>
        )}

        {/* Item counter */}
        <div
          className="flex items-center gap-2 rounded-lg"
          style={{
            padding: "5px 10px",
            background: "var(--brand-700)",
            border: "1px solid var(--brand-600)",
          }}
        >
          <span style={{ fontSize: "11px", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
            Items
          </span>
          <span
            key={totalItemCount}
            className="flex items-center justify-center rounded-md font-bold animate-badge-pop"
            style={{
              width: "22px",
              height: "22px",
              fontSize: "11px",
              background: totalItemCount > 0 ? "var(--accent-primary)" : "#e4e4e7",
              color: totalItemCount > 0 ? "#fff" : "var(--text-muted)",
            }}
          >
            {totalItemCount}
          </span>
        </div>
      </div>
    </header>
  );
}
