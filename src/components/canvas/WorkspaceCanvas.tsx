"use client";

import { useWorkspace } from "@/contexts/WorkspaceContext";
import WorkspaceScene from "./WorkspaceScene";
import FloatingAddButton from "./FloatingAddButton";

export default function WorkspaceCanvas() {
  const { state, hasAddon, toggleAccessory, toggleAddon, hasAccessory } = useWorkspace();

  const hasDesk     = state.desk !== null;
  const hasMonitor  = hasAccessory("monitor-27") || hasAccessory("monitor-32") || hasAccessory("monitor-ultrawide");
  const hasKeyboard = hasAccessory("keyboard-mechanical") || hasAccessory("keyboard-wireless");
  const hasMouse    = hasAccessory("mouse-vertical") || hasAccessory("mouse-trackpad");
  const hasLamp     = hasAccessory("ring-light");
  const hasMic      = hasAccessory("mic-condenser");
  const hasWebcam   = hasAccessory("webcam-4k");
  const hasPlant    = hasAddon("plant");

  return (
    <div className="flex flex-col w-full h-full">
      {/* ── Heading ────────────────────────────────────────────── */}
      <div style={{ padding: "32px 24px 20px", textAlign: "center", flexShrink: 0 }}>
        <h1
          style={{
            fontSize: "22px",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: "var(--text-primary)",
            lineHeight: 1.15,
          }}
        >
          Design Your Workspace
        </h1>
        <p
          style={{
            marginTop: "5px",
            fontSize: "12px",
            color: "var(--text-muted)",
            fontFamily: "var(--font-mono)",
            letterSpacing: "0.06em",
          }}
        >
          — select desk · chair · accessories —
        </p>
      </div>

      {/* ── Canvas Frame ───────────────────────────────────────── */}
      <div
        className="relative mx-4 mb-3 flex-1 rounded-2xl overflow-hidden canvas-grid"
        style={{
          minHeight: "340px",
          /* Warm parchment — the "Bali room" */
          background: "#ede9e0",
          border: "1px solid var(--brand-600)",
          boxShadow: "0 1px 4px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.04)",
        }}
      >
        {/* Subtle warm vignette that darkens toward the bottom (depth) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 90% 80% at 50% 45%, transparent 35%, rgba(215,208,196,0.55) 100%)",
            zIndex: 1,
          }}
        />

        {/* Sunlight bloom from top-right corner */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: 0,
            right: 0,
            width: "55%",
            height: "45%",
            background:
              "radial-gradient(ellipse 100% 80% at 100% 0%, rgba(251,191,36,0.1) 0%, transparent 70%)",
            zIndex: 1,
          }}
        />

        {/* Scene layer */}
        <div className="absolute inset-0" style={{ zIndex: 2 }}>
          <WorkspaceScene />
        </div>

        {/* ── Live Preview badge ── */}
        <div className="absolute" style={{ top: "24px", left: "24px", zIndex: 10 }}>
          <div
            className="flex items-center gap-1.5 rounded-md"
            style={{
              padding: "4px 9px",
              background: "rgba(255,255,255,0.85)",
              border: "1px solid rgba(0,0,0,0.08)",
              backdropFilter: "blur(8px)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse-glow"
              style={{ background: "var(--accent-primary)", flexShrink: 0 }}
            />
            <span
              className="section-label"
              style={{ fontSize: "9px" }}
            >
              Live Preview
            </span>
          </div>
        </div>

        {/* ── Floating Add Buttons (right column) — when desk selected ── */}
        {hasDesk && (
          <div
            className="absolute flex flex-col"
            style={{
              right: "24px",
              top: "50%",
              transform: "translateY(-50%)",
              gap: "8px",
              zIndex: 10,
            }}
          >
            <FloatingAddButton
              label="Add Monitor"
              addedLabel="Monitor Added"
              isAdded={hasMonitor}
              onToggle={() => toggleAccessory("monitor-27")}
            />
            <FloatingAddButton
              label="Add Webcam 4K"
              addedLabel="Webcam On"
              isAdded={hasWebcam}
              onToggle={() => toggleAccessory("webcam-4k")}
            />
            <FloatingAddButton
              label="Place a Plant 🌿"
              addedLabel="Plant Added"
              isAdded={hasPlant}
              onToggle={() => toggleAddon("plant")}
            />
            <FloatingAddButton
              label="Add Ring Light"
              addedLabel="Lights On"
              isAdded={hasLamp}
              onToggle={() => toggleAccessory("ring-light")}
            />
          </div>
        )}

        {/* ── Bottom inline quick-adds ── */}
        {hasDesk && (
          <div
            className="absolute flex items-center bottom-3 sm:bottom-6"
            style={{
              left: "50%",
              transform: "translateX(-50%)",
              gap: "8px",
              zIndex: 10,
            }}
          >
            {[
              { label: "+ Keyboard", isAdded: hasKeyboard, onToggle: () => toggleAccessory("keyboard-mechanical") },
              { label: "+ Mouse",    isAdded: hasMouse,    onToggle: () => toggleAccessory("mouse-vertical") },
              { label: "+ Mic",      isAdded: hasMic,      onToggle: () => toggleAccessory("mic-condenser") },
            ].map(({ label, isAdded, onToggle }) => (
              <button
                key={label}
                onClick={onToggle}
                style={{
                  padding: "5px 11px",
                  borderRadius: "6px",
                  fontSize: "11px",
                  fontWeight: 600,
                  border: isAdded
                    ? "1px solid rgba(5,150,105,0.4)"
                    : "1px solid rgba(0,0,0,0.12)",
                  background: isAdded
                    ? "rgba(5,150,105,0.08)"
                    : "rgba(255,255,255,0.9)",
                  color: isAdded ? "var(--accent-primary)" : "var(--text-secondary)",
                  backdropFilter: "blur(8px)",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                  boxShadow: isAdded
                    ? "0 0 8px rgba(5,150,105,0.1)"
                    : "0 1px 4px rgba(0,0,0,0.08)",
                }}
              >
                {isAdded ? `✓ ${label.replace("+ ", "")}` : label}
              </button>
            ))}
          </div>
        )}

        {/* ── No-desk hint ── */}
        {!hasDesk && (
          <div
            className="absolute flex justify-center"
            style={{ bottom: "24px", left: 0, right: 0, zIndex: 10 }}
          >
            <div
              className="flex items-center gap-2 rounded-lg"
              style={{
                padding: "7px 16px",
                background: "rgba(255,255,255,0.9)",
                border: "1px solid rgba(0,0,0,0.1)",
                backdropFilter: "blur(10px)",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              }}
            >
              <span style={{ fontSize: "11px", color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>
                ← Choose a desk from the sidebar to begin
              </span>
            </div>
          </div>
        )}
      </div>

      {/* ── Status Bar ─────────────────────────────────────────── */}
      <div
        className="shrink-0 mx-4 mb-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0"
        style={{
          padding: "12px 18px",
          background: "#ffffff",
          border: "1px solid var(--brand-600)",
          boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
        }}
      >
        <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center">
          {[
            { label: "Desk",        val: state.desk  ? "✓" : "—", active: !!state.desk },
            { label: "Chair",       val: state.chair ? "✓" : "—", active: !!state.chair },
            { label: "Accessories", val: String(state.accessories.size), active: state.accessories.size > 0 },
          ].map(({ label, val, active }) => (
            <div key={label} className="flex items-center" style={{ gap: "5px" }}>
              <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>{label}</span>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  fontFamily: "var(--font-mono)",
                  color: active ? "var(--accent-primary)" : "var(--text-muted)",
                }}
              >
                {val}
              </span>
            </div>
          ))}
        </div>
        <span style={{ fontSize: "10px", color: "var(--text-muted)", fontFamily: "var(--font-mono)", textAlign: "center" }}>
          {state.desk && state.chair ? "🎉 Base setup ready!" : "Build your setup →"}
        </span>
      </div>
    </div>
  );
}
