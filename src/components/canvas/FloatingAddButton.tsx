"use client";

/**
 * FloatingAddButton — a compact callout pill rendered directly on the
 * workspace canvas. Matches the "+ Add Monitor!" style from the sketch.
 *
 * Visual contract (Tropical Light Mode):
 *  inactive → white surface, subtle dark border, slate text
 *  active   → emerald thin border, emerald text, 8% emerald bg tint
 */
interface FloatingAddButtonProps {
  label: string;
  addedLabel?: string;
  isAdded: boolean;
  onToggle: () => void;
  style?: React.CSSProperties;
}

export default function FloatingAddButton({
  label,
  addedLabel,
  isAdded,
  onToggle,
  style,
}: FloatingAddButtonProps) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "6px", ...style }}>
      {/* Dashed connector line pointing left */}
      <div
        style={{
          width: "20px",
          height: "1px",
          borderTop: `1px dashed ${isAdded ? "rgba(5, 150, 105, 0.4)" : "rgba(0, 0, 0, 0.15)"}`,
          transition: "border-color 0.2s ease",
          flexShrink: 0,
        }}
      />
      {/* Arrow head */}
      <div
        style={{
          width: 0,
          height: 0,
          borderTop: "3px solid transparent",
          borderBottom: "3px solid transparent",
          borderRight: `5px solid ${isAdded ? "rgba(5, 150, 105, 0.4)" : "rgba(0, 0, 0, 0.15)"}`,
          marginLeft: "-2px",
          flexShrink: 0,
          transition: "border-color 0.2s ease",
        }}
      />

      {/* Pill button */}
      <button
        onClick={onToggle}
        aria-pressed={isAdded}
        aria-label={isAdded ? `Remove ${label}` : `Add ${label}`}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "5px",
          padding: "5px 10px",
          borderRadius: "6px",
          fontSize: "11px",
          fontWeight: 600,
          whiteSpace: "nowrap",
          cursor: "pointer",
          transition: "all 0.18s ease",
          border: isAdded
            ? "1px solid rgba(5, 150, 105, 0.35)"
            : "1px solid rgba(0, 0, 0, 0.1)",
          background: isAdded
            ? "rgba(5, 150, 105, 0.08)"
            : "rgba(255, 255, 255, 0.95)",
          color: isAdded
            ? "var(--accent-primary)"
            : "var(--text-secondary)",
          backdropFilter: "blur(10px)",
          boxShadow: isAdded
            ? "0 0 10px rgba(5, 150, 105, 0.15)"
            : "0 1px 3px rgba(0, 0, 0, 0.05)",
        }}
      >
        {/* Icon */}
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "14px",
            height: "14px",
            borderRadius: "3px",
            fontSize: "9px",
            fontWeight: 800,
            background: isAdded
              ? "rgba(5, 150, 105, 0.2)"
              : "rgba(5, 150, 105, 0.1)",
            color: "var(--accent-primary)",
            flexShrink: 0,
          }}
        >
          {isAdded ? "✓" : "+"}
        </span>
        <span>{isAdded ? (addedLabel ?? `${label} ✓`) : label}</span>
      </button>
    </div>
  );
}
