"use client";

import { cn } from "@/lib/utils";
import { useWorkspace } from "@/contexts/WorkspaceContext";

/**
 * SceneItem — animates an item in/out of the scene with a spring effect.
 * Items "pop" in when added and fade out when removed.
 */
function SceneItem({
  visible,
  children,
  className,
  style,
  delay = 0,
}: {
  visible: boolean;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
}) {
  return (
    <div
      className={cn(
        "transition-all",
        visible
          ? "opacity-100 scale-100 translate-y-0"
          : "opacity-0 scale-50 translate-y-4 pointer-events-none",
        className
      )}
      style={{
        transitionDuration: "500ms",
        transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        transitionDelay: visible ? `${delay}ms` : "0ms",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─── Desk color config ─────────────────────────────────────────────
const DESK_THEME = {
  standing: {
    topColor: "linear-gradient(180deg, #3d4663 0%, #252e42 100%)",
    faceColor: "linear-gradient(180deg, #2a3347 0%, #1c2233 100%)",
    accentColor: "#6366f1",   /* indigo */
    label: "Standing Desk",
  },
  standard: {
    topColor: "linear-gradient(180deg, #8a5332 0%, #5e3820 100%)",
    faceColor: "linear-gradient(180deg, #6f4228 0%, #4e2e1a 100%)",
    accentColor: "#f59e0b",   /* amber */
    label: "Standard Desk",
  },
  "l-shaped": {
    topColor: "linear-gradient(180deg, #4a3f34 0%, #302b22 100%)",
    faceColor: "linear-gradient(180deg, #3c3228 0%, #27221a 100%)",
    accentColor: "#10b981",   /* emerald */
    label: "L-Shaped Desk",
  },
} as const;

// ─── Chair color config ────────────────────────────────────────────
const CHAIR_THEME = {
  ergonomic: {
    color: "#4a5568",
    highlight: "#718096",
    label: "Ergonomic Chair",
  },
  gaming: {
    color: "#1a1a2e",
    highlight: "#f05a7e",
    label: "Gaming Chair",
  },
  stool: {
    color: "#6b4226",
    highlight: "#a0673a",
    label: "Active Stool",
  },
} as const;

// ─── WorkspaceScene ────────────────────────────────────────────────

export default function WorkspaceScene() {
  const { state, hasAddon } = useWorkspace();

  const desk = state.desk;
  const chair = state.chair;
  const acc = state.accessories;

  const hasDesk = desk !== null;
  const hasChair = chair !== null;
  const hasMonitor = acc.has("monitor-27") || acc.has("monitor-32") || acc.has("monitor-ultrawide");
  const hasUltrawide = acc.has("monitor-ultrawide");
  const hasDualMonitor = acc.has("monitor-32") || acc.has("monitor-27");
  const hasKeyboard = acc.has("keyboard-mechanical") || acc.has("keyboard-wireless");
  const hasMouse = acc.has("mouse-vertical") || acc.has("mouse-trackpad");
  const hasLamp = acc.has("ring-light");
  const hasMic = acc.has("mic-condenser");
  const hasWebcam = acc.has("webcam-4k");
  const hasLaptopStand = acc.has("laptop-stand");
  const hasDeskMat = acc.has("desk-mat");
  const hasHub = acc.has("usb-hub");
  const hasPlant = hasAddon("plant");
  const isEmpty = !hasDesk && !hasChair;

  const deskTheme = desk ? DESK_THEME[desk] : null;
  const chairTheme = chair ? CHAIR_THEME[chair] : null;

  return (
    <div className="relative w-full h-full overflow-visible select-none">
      {/* ── Background — pure obsidian (grid handled by canvas-grid on parent) ─── */}
      <div
        className="absolute inset-0"
        style={{ background: "transparent" }}
      />

      {/* ── Ambient monitor glow (emerald when monitor is on) ─── */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: hasMonitor ? 1 : 0,
          background:
            "radial-gradient(ellipse 50% 35% at 50% 28%, rgba(5,150,105,0.06) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      {/* ── Dot grid texture ─── */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.15) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* ── Bali Window (background detail) ─── */}
      <div
        className="absolute flex items-center justify-center transition-opacity duration-500"
        style={{ top: "4%", left: "50%", transform: "translateX(-50%)" }}
      >
        <div
          className="rounded-xl px-4 py-1.5 flex items-center gap-2"
          style={{
            background: "rgba(255, 255, 255, 0.85)",
            border: "1px solid var(--brand-600)",
            boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
          }}
        >
          <span className="text-[11px] text-text-secondary font-mono" style={{ color: "var(--text-secondary)" }}>🌴 Bali, Indonesia</span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-primary animate-pulse-glow" />
        </div>
      </div>

      {/* ── Empty State ─── */}
      {isEmpty && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center animate-fade-in"
          style={{ gap: "28px", padding: "24px" }}
        >
          {/* Icon + heading */}
          <div className="flex flex-col items-center animate-float" style={{ gap: "14px" }}>
            <div
              className="flex items-center justify-center rounded-2xl"
              style={{
                width: "72px",
                height: "72px",
                background: "rgba(5, 150, 105, 0.08)",
                border: "1px solid rgba(5, 150, 105, 0.2)",
                fontSize: "32px",
                boxShadow: "0 4px 12px rgba(5, 150, 105, 0.08)",
              }}
            >
              🪑
            </div>
            <div className="text-center" style={{ maxWidth: "260px" }}>
              <p
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.3,
                }}
              >
                Your workspace is empty
              </p>
              <p
                style={{
                  marginTop: "7px",
                  fontSize: "12px",
                  color: "var(--text-secondary)",
                  lineHeight: 1.6,
                }}
              >
                Pick a desk and chair from the sidebar,<br />
                then layer in monitors & accessories.
              </p>
            </div>
          </div>

          {/* Ghost desk slot */}
          <div
            className="flex items-center justify-center rounded-xl"
            style={{
              width: "52%",
              height: "56px",
              border: "1px dashed var(--brand-600)",
              background: "rgba(0, 0, 0, 0.015)",
            }}
          >
            <span
              style={{
                fontSize: "10px",
                color: "var(--text-muted)",
                fontFamily: "var(--font-mono)",
                letterSpacing: "0.08em",
              }}
            >
              DESK AREA
            </span>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════
          WORKSPACE SCENE  (visible when at least desk or chair is selected)
          ══════════════════════════════════════════════════════════ */}
      <div
        className="absolute"
        style={{ top: "12%", left: "14%", right: "14%", bottom: "10%" }}
      >
        {/* ── DESK GROUP ─────────────────────────────────────────── */}
        {hasDesk && deskTheme && (
          <div
            className="absolute animate-slide-in-up"
            style={{
              left: 0, right: 0,
              top: "38%",
            }}
          >
            {/* ── Items ON the desk (above the surface) ── */}
            <div
              className="absolute w-full"
              style={{ bottom: "100%", paddingBottom: "4px", height: "180px" }}
            >
              {/* ─ Desk mat (flat surface overlay on desk) ─ */}
              <SceneItem
                visible={hasDeskMat}
                className="absolute"
                delay={0}
                style={{ bottom: 0, left: "5%", right: "5%", height: "12px" }}
              >
                <div
                  className="w-full h-full rounded-sm"
                  style={{
                    background: "linear-gradient(90deg, #1a1040 0%, #231854 50%, #1a1040 100%)",
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
                    borderRadius: "3px",
                  }}
                />
              </SceneItem>

              {/* ─ Plant (left side of desk) ─ */}
              <SceneItem
                visible={hasPlant}
                delay={80}
                className="absolute flex flex-col items-center"
                style={{ bottom: 0, left: "-4%", width: "70px" }}
              >
                <div className="text-3xl" style={{ filter: "drop-shadow(0 2px 8px rgba(56,217,169,0.4))", lineHeight: 1 }}>
                  🌿
                </div>
                <div
                  className="rounded-full"
                  style={{
                    width: "28px", height: "18px", marginTop: "-4px",
                    background: "linear-gradient(180deg, #5a3e2b 0%, #3d2a1a 100%)",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.4)",
                  }}
                />
              </SceneItem>

              {/* ─ Laptop Stand (left of center) ─ */}
              <SceneItem
                visible={hasLaptopStand}
                delay={40}
                className="absolute flex flex-col items-center"
                style={{ bottom: "0", left: "18%", width: "80px" }}
              >
                <div className="text-2xl" style={{ filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.5))", lineHeight: 1 }}>
                  💻
                </div>
                <div
                  style={{
                    width: "50px", height: "8px", marginTop: "2px",
                    background: "linear-gradient(180deg, #666 0%, #444 100%)",
                    borderRadius: "2px",
                    clipPath: "polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)",
                  }}
                />
              </SceneItem>

              {/* ─ Monitor(s) ─ */}
              <SceneItem
                visible={hasMonitor}
                delay={0}
                className="absolute flex items-end justify-center gap-1"
                style={{ bottom: "8px", left: "20%", right: "20%", height: "130px" }}
              >
                {/* Main monitor */}
                <div className="flex flex-col items-center gap-0">
                  {/* Webcam dot on top of monitor */}
                  {hasWebcam && (
                    <div
                      className="rounded-full mb-1 animate-pulse-glow"
                      style={{
                        width: "8px", height: "8px",
                        background: "#38d9a9",
                        boxShadow: "0 0 6px rgba(56,217,169,0.8)",
                      }}
                    />
                  )}
                  {/* Monitor screen */}
                  <div
                    style={{
                      width: hasUltrawide ? "160px" : hasDualMonitor ? "90px" : "110px",
                      height: hasUltrawide ? "90px" : hasDualMonitor ? "62px" : "72px",
                      background: "linear-gradient(135deg, #0f0c2e 0%, #1a1040 30%, #0d1547 70%, #0a0820 100%)",
                      borderRadius: "4px 4px 0 0",
                      border: "2px solid #2a2040",
                      position: "relative",
                      boxShadow: "0 0 20px rgba(124,94,245,0.3), inset 0 0 30px rgba(56,217,169,0.05)",
                      overflow: "hidden",
                    }}
                  >
                    {/* Screen scanlines */}
                    <div
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.3) 3px, rgba(0,0,0,0.3) 4px)",
                      }}
                    />
                    {/* Screen content glow */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background: "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(124,94,245,0.25) 0%, transparent 70%)",
                      }}
                    />
                    {/* Code lines hint */}
                    <div className="absolute bottom-2 left-3 right-3 flex flex-col gap-1">
                      {[80, 60, 70, 45].map((w, i) => (
                        <div
                          key={i}
                          className="rounded-full"
                          style={{
                            height: "2px",
                            width: `${w}%`,
                            background: i % 2 === 0
                              ? "rgba(124,94,245,0.6)"
                              : "rgba(56,217,169,0.4)",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  {/* Monitor stand neck */}
                  <div style={{ width: "10px", height: "14px", background: "#333", borderRadius: "0 0 2px 2px" }} />
                  {/* Monitor stand base */}
                  <div style={{ width: "40px", height: "5px", background: "linear-gradient(180deg, #444 0%, #222 100%)", borderRadius: "3px" }} />
                </div>

                {/* Second monitor (if dual/no ultrawide) */}
                {hasDualMonitor && !hasUltrawide && (
                  <div className="flex flex-col items-center gap-0">
                    <div
                      style={{
                        width: "90px",
                        height: "62px",
                        background: "linear-gradient(135deg, #0f0c2e 0%, #1a1040 50%, #0a0820 100%)",
                        borderRadius: "4px 4px 0 0",
                        border: "2px solid #2a2040",
                        boxShadow: "0 0 16px rgba(124,94,245,0.25)",
                        overflow: "hidden",
                        position: "relative",
                      }}
                    >
                      <div
                        className="absolute inset-0"
                        style={{
                          background: "radial-gradient(ellipse 70% 70% at 50% 50%, rgba(240,90,126,0.15) 0%, transparent 70%)",
                        }}
                      />
                    </div>
                    <div style={{ width: "8px", height: "12px", background: "#333", borderRadius: "0 0 2px 2px" }} />
                    <div style={{ width: "32px", height: "4px", background: "linear-gradient(180deg, #444 0%, #222 100%)", borderRadius: "3px" }} />
                  </div>
                )}
              </SceneItem>

              {/* ─ Mic ─ */}
              <SceneItem
                visible={hasMic}
                delay={120}
                className="absolute flex flex-col items-center"
                style={{ bottom: "10px", right: "28%", width: "36px" }}
              >
                <div className="text-xl" style={{ filter: "drop-shadow(0 2px 8px rgba(240,90,126,0.4))", lineHeight: 1 }}>
                  🎙️
                </div>
                <div style={{ width: "2px", height: "16px", background: "#555" }} />
                <div style={{ width: "20px", height: "4px", background: "#333", borderRadius: "3px" }} />
              </SceneItem>

              {/* ─ Ring Light / Lamp ─ */}
              <SceneItem
                visible={hasLamp}
                delay={60}
                className="absolute flex flex-col items-center"
                style={{ bottom: "4px", right: "4%", width: "56px" }}
              >
                {/* Ring light glow */}
                <div
                  className="rounded-full flex items-center justify-center animate-pulse-glow"
                  style={{
                    width: "44px", height: "44px",
                    border: "5px solid rgba(255,200,80,0.7)",
                    boxShadow: "0 0 16px rgba(255,200,80,0.5), inset 0 0 12px rgba(255,200,80,0.2)",
                  }}
                >
                  <div
                    className="rounded-full"
                    style={{ width: "16px", height: "16px", background: "rgba(255,220,120,0.8)" }}
                  />
                </div>
                {/* Stand */}
                <div style={{ width: "3px", height: "20px", background: "#555", borderRadius: "2px", marginTop: "2px" }} />
                <div style={{ width: "24px", height: "4px", background: "#333", borderRadius: "3px" }} />
              </SceneItem>

              {/* ─ USB Hub ─ */}
              <SceneItem
                visible={hasHub}
                delay={100}
                className="absolute"
                style={{ bottom: "4px", right: "42%", width: "40px" }}
              >
                <div
                  className="rounded"
                  style={{
                    width: "40px", height: "14px",
                    background: "linear-gradient(180deg, #2a2040 0%, #1a1030 100%)",
                    border: "1px solid #3a3060",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.4)",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* USB ports indicators */}
                  <div className="absolute inset-y-0 left-1 flex items-center gap-1">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="rounded-sm"
                        style={{ width: "5px", height: "4px", background: "#7c5ef5", opacity: 0.7 }}
                      />
                    ))}
                  </div>
                </div>
              </SceneItem>

              {/* ─ Keyboard ─ */}
              <SceneItem
                visible={hasKeyboard}
                delay={40}
                className="absolute"
                style={{ bottom: "2px", left: "26%", right: "30%" }}
              >
                <div
                  className="rounded"
                  style={{
                    height: "18px",
                    background: acc.has("keyboard-mechanical")
                      ? "linear-gradient(180deg, #2a1a0a 0%, #1a1000 100%)"
                      : "linear-gradient(180deg, #2a2a3a 0%, #1a1a2a 100%)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 3px 10px rgba(0,0,0,0.5)",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Key rows */}
                  {[85, 95, 80].map((w, i) => (
                    <div
                      key={i}
                      className="absolute rounded-full"
                      style={{
                        left: `${(100 - w) / 2}%`,
                        width: `${w}%`,
                        height: "2px",
                        top: `${18 + i * 26}%`,
                        background: acc.has("keyboard-mechanical")
                          ? `rgba(${i === 0 ? "255,80,80" : i === 1 ? "80,255,160" : "80,160,255"},0.5)`
                          : "rgba(255,255,255,0.12)",
                      }}
                    />
                  ))}
                </div>
              </SceneItem>

              {/* ─ Mouse ─ */}
              <SceneItem
                visible={hasMouse}
                delay={60}
                className="absolute"
                style={{ bottom: "2px", right: "12%", width: "24px" }}
              >
                <div
                  style={{
                    width: "22px", height: "32px",
                    background: acc.has("mouse-vertical")
                      ? "linear-gradient(180deg, #3a3a4a 0%, #1a1a2a 100%)"
                      : "linear-gradient(180deg, #e0e0e0 0%, #b0b0b0 100%)",
                    borderRadius: "50% 50% 40% 40% / 40% 40% 50% 50%",
                    border: "1px solid rgba(255,255,255,0.1)",
                    boxShadow: "0 3px 8px rgba(0,0,0,0.4)",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      position: "absolute", top: "30%", left: "50%", transform: "translateX(-50%)",
                      width: "1px", height: "30%", background: "rgba(255,255,255,0.2)"
                    }}
                  />
                </div>
              </SceneItem>
            </div>

            {/* ── Desk Top Edge (the visible top face) ── */}
            <div
              className="w-full"
              style={{
                height: "16px",
                background: deskTheme.topColor,
                borderRadius: "3px 3px 0 0",
                boxShadow: `inset 0 2px 0 rgba(255,255,255,0.12), 0 0 0 1px rgba(0,0,0,0.3), 0 0 20px ${deskTheme.accentColor}22`,
                borderTop: `1px solid ${deskTheme.accentColor}44`,
              }}
            />

            {/* ── Desk Front Face ── */}
            <div
              className="w-full relative overflow-hidden"
              style={{
                height: "72px",
                background: deskTheme.faceColor,
                borderRadius: "0 0 6px 6px",
                boxShadow: "0 12px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
              }}
            >
              {/* Desk drawer details */}
              <div
                className="absolute flex gap-1"
                style={{ right: "12px", top: "50%", transform: "translateY(-50%)" }}
              >
                {[0, 1].map((i) => (
                  <div
                    key={i}
                    className="rounded-sm"
                    style={{
                      width: "28px", height: "36px",
                      background: "rgba(0,0,0,0.2)",
                      border: "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    <div
                      className="rounded-full mx-auto mt-3"
                      style={{ width: "6px", height: "6px", background: "rgba(255,255,255,0.15)" }}
                    />
                  </div>
                ))}
              </div>

              {/* Standing desk height indicator */}
              {desk === "standing" && (
                <div
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1"
                >
                  <div
                    className="rounded-full"
                    style={{
                      width: "6px", height: "6px",
                      background: deskTheme.accentColor,
                      boxShadow: `0 0 8px ${deskTheme.accentColor}`,
                    }}
                  />
                  <span className="text-[9px] font-mono" style={{ color: deskTheme.accentColor, opacity: 0.8 }}>
                    ↕ Electric
                  </span>
                </div>
              )}
            </div>

            {/* ── Desk Legs ── */}
            <div className="flex justify-between px-6 w-full">
              {[0, 1].map((i) => (
                <div
                  key={i}
                  style={{
                    width: "10px", height: "28px",
                    background: "linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.6) 100%)",
                    borderRadius: "0 0 3px 3px",
                  }}
                />
              ))}
            </div>

            {/* L-shaped wing extension */}
            {desk === "l-shaped" && (
              <div
                className="absolute"
                style={{
                  right: "-22%", top: "0",
                  width: "25%", height: "16px",
                  background: deskTheme.topColor,
                  borderRadius: "3px",
                  boxShadow: `inset 0 2px 0 rgba(255,255,255,0.1), 0 0 0 1px rgba(0,0,0,0.3)`,
                }}
              />
            )}
          </div>
        )}

        {/* ── CHAIR GROUP ────────────────────────────────────────── */}
        {hasChair && chairTheme && (
          <div
            className="absolute flex flex-col items-center animate-slide-in-up"
            style={{ left: "32%", right: "32%", top: "72%" }}
          >
            {/* Chair back */}
            <div
              className="w-full rounded-t-xl relative overflow-hidden"
              style={{
                height: "52px",
                background: `linear-gradient(180deg, ${chairTheme.highlight} 0%, ${chairTheme.color} 100%)`,
                boxShadow: `0 4px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)`,
              }}
            >
              {/* Gaming chair accent stripe */}
              {chair === "gaming" && (
                <div
                  className="absolute inset-y-0 right-0 w-4"
                  style={{
                    background: "linear-gradient(180deg, #f05a7e 0%, #c0394f 100%)",
                    boxShadow: "inset -1px 0 0 rgba(0,0,0,0.2)",
                  }}
                />
              )}
              {/* Stool top disc */}
              {chair === "stool" && (
                <div
                  className="absolute inset-x-0 bottom-0 mx-auto rounded-full"
                  style={{
                    width: "60%", height: "80%",
                    background: "rgba(255,255,255,0.07)",
                  }}
                />
              )}
              {/* Mesh pattern for ergonomic */}
              {chair === "ergonomic" && (
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(255,255,255,0.3) 4px, rgba(255,255,255,0.3) 5px)",
                  }}
                />
              )}
            </div>

            {/* Chair seat */}
            <div
              className="rounded"
              style={{
                width: "115%", height: "18px", marginTop: "3px",
                background: `linear-gradient(180deg, ${chairTheme.color} 0%, rgba(0,0,0,0.3) 100%)`,
                boxShadow: "0 6px 16px rgba(0,0,0,0.4)",
                borderRadius: "3px",
              }}
            />

            {/* Chair stem */}
            <div
              style={{
                width: "10px", height: "24px", marginTop: "2px",
                background: "linear-gradient(180deg, #555 0%, #333 100%)",
                borderRadius: "2px",
              }}
            />

            {/* Chair gas cylinder */}
            <div
              style={{
                width: "6px", height: "10px",
                background: "#444",
                borderRadius: "2px",
              }}
            />

            {/* Chair base (5-star) */}
            <div className="relative flex items-center justify-center mt-1">
              {[0, 72, 144, 216, 288].map((angle) => (
                <div
                  key={angle}
                  className="absolute"
                  style={{
                    width: "36px", height: "4px",
                    background: "linear-gradient(90deg, #444 0%, #333 100%)",
                    borderRadius: "2px",
                    transform: `rotate(${angle}deg)`,
                    transformOrigin: "left center",
                    left: "0",
                    top: "0",
                    marginTop: "-2px",
                  }}
                />
              ))}
              <div style={{ width: "10px", height: "4px" }} />
            </div>
          </div>
        )}

        {/* ── Floor Shadow Ellipse ── */}
        <div
          className="absolute"
          style={{
            bottom: "2%",
            left: "5%",
            right: "5%",
            height: "36px",
            background: "radial-gradient(ellipse, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0.15) 55%, transparent 80%)",
            borderRadius: "50%",
            filter: "blur(10px)",
          }}
        />
      </div>

      {/* ── Scene label (desk type shown at bottom) ─── */}
      {hasDesk && deskTheme && (
        <div
          className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-fade-in"
          style={{ zIndex: 5 }}
        >
          <div
            className="flex items-center gap-2"
            style={{
              padding: "4px 12px",
              borderRadius: "999px",
              background: "rgba(255,255,255,0.9)",
              border: `1px solid ${deskTheme.accentColor}30`,
              boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
              backdropFilter: "blur(8px)",
            }}
          >
            <span
              className="rounded-full"
              style={{
                width: "6px",
                height: "6px",
                background: deskTheme.accentColor,
                boxShadow: `0 0 6px ${deskTheme.accentColor}`,
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontSize: "10px",
                fontFamily: "var(--font-mono)",
                color: "var(--text-secondary)",
              }}
            >
              {deskTheme.label}{chairTheme ? ` · ${chairTheme.label}` : ""}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
