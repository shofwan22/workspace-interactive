"use client";

import { useWorkspace } from "@/contexts/WorkspaceContext";
import { ADDONS } from "@/lib/catalogue";
import { formatIDR } from "@/lib/utils";
import type { AddOnZone, AddOnId } from "@/types/workspace";

// ─── Zone Config ──────────────────────────────────────────────────

interface ZoneConfig {
  id: AddOnZone;
  label: string;
  emoji: string;
  tagline: string;
  accent: string;         /* hex color */
}

const ZONES: ZoneConfig[] = [
  { id: "coffee",  label: "Coffee Station", emoji: "☕", tagline: "Fuel your focus",           accent: "#f59e0b" },
  { id: "outdoor", label: "Outdoor Gear",   emoji: "🏄", tagline: "Bali adventures await",     accent: "#10b981" },
  { id: "relax",   label: "Relax Zone",     emoji: "🛋️", tagline: "Recharge between sprints",  accent: "#6366f1" },
  { id: "garage",  label: "Garage Space",   emoji: "🔧", tagline: "For makers & tinkerers",    accent: "#ec4899" },
];

// ─── AddOnCard ─────────────────────────────────────────────────────

function AddOnCard({
  name,
  emoji,
  description,
  pricePerDay,
  isAdded,
  onToggle,
  accent,
}: {
  id: AddOnId;
  name: string;
  emoji: string;
  description: string;
  pricePerDay: number;
  isAdded: boolean;
  onToggle: () => void;
  accent: string;
}) {
  return (
    <button
      onClick={onToggle}
      aria-pressed={isAdded}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "11px",
        width: "100%",
        padding: "10px 12px",
        borderRadius: "10px",
        textAlign: "left",
        cursor: "pointer",
        transition: "all 0.18s ease",
        border: isAdded
          ? `1px solid ${accent}40`
          : "1px solid rgba(255,255,255,0.06)",
        background: isAdded
          ? `${accent}09`
          : "rgba(255,255,255,0.02)",
        boxShadow: isAdded
          ? `0 0 0 1px ${accent}18 inset`
          : "none",
        position: "relative",
      }}
    >
      {/* Checkmark badge */}
      {isAdded && (
        <span
          className="animate-badge-pop"
          style={{
            position: "absolute",
            top: "7px",
            right: "8px",
            width: "16px",
            height: "16px",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "9px",
            fontWeight: 700,
            background: accent,
            color: "#fff",
          }}
        >
          ✓
        </span>
      )}

      {/* Emoji icon */}
      <div
        style={{
          width: "34px",
          height: "34px",
          borderRadius: "8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "17px",
          flexShrink: 0,
          background: isAdded ? `${accent}15` : "rgba(255,255,255,0.04)",
          border: `1px solid ${isAdded ? accent + "25" : "rgba(255,255,255,0.07)"}`,
          transition: "all 0.18s ease",
        }}
      >
        {emoji}
      </div>

      {/* Text */}
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "2px" }}>
        <span
          style={{
            fontSize: "12px",
            fontWeight: 600,
            color: isAdded ? accent : "var(--text-secondary)",
            display: "block",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            transition: "color 0.18s ease",
          }}
        >
          {name}
        </span>
        <span
          style={{
            fontSize: "10px",
            color: "var(--text-muted)",
            display: "block",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {description}
        </span>
        <span
          style={{
            fontSize: "10px",
            fontFamily: "var(--font-mono)",
            color: isAdded ? accent : "var(--text-muted)",
            fontWeight: 600,
            transition: "color 0.18s ease",
            marginTop: "1px",
          }}
        >
          {formatIDR(pricePerDay)}/day
        </span>
      </div>
    </button>
  );
}

// ─── ZoneSection ───────────────────────────────────────────────────

function ZoneSection({ id, label, emoji, tagline, accent }: ZoneConfig) {
  const { hasAddon, toggleAddon } = useWorkspace();
  const items = ADDONS.filter((a) => a.zone === id);
  const addedCount = items.filter((a) => hasAddon(a.id)).length;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        padding: "16px",
        borderRadius: "14px",
        border: addedCount > 0
          ? `1px solid ${accent}25`
          : "1px solid rgba(255,255,255,0.06)",
        background: addedCount > 0
          ? `${accent}06`
          : "var(--brand-700)",
        transition: "border-color 0.25s ease, background 0.25s ease",
      }}
    >
      {/* Zone header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {/* Zone icon */}
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "16px",
              background: `${accent}12`,
              border: `1px solid ${accent}25`,
              flexShrink: 0,
            }}
          >
            {emoji}
          </div>
          <div>
            <h3
              style={{
                fontSize: "13px",
                fontWeight: 700,
                color: accent,
                lineHeight: 1.2,
                letterSpacing: "-0.01em",
              }}
            >
              {label}
            </h3>
            <p style={{ fontSize: "10px", color: "var(--text-muted)", lineHeight: 1.3 }}>
              {tagline}
            </p>
          </div>
        </div>

        {/* Count badge */}
        {addedCount > 0 && (
          <div
            className="animate-badge-pop"
            style={{
              padding: "2px 8px",
              borderRadius: "999px",
              fontSize: "10px",
              fontWeight: 700,
              fontFamily: "var(--font-mono)",
              color: accent,
              background: `${accent}15`,
              border: `1px solid ${accent}30`,
              flexShrink: 0,
            }}
          >
            {addedCount}/{items.length}
          </div>
        )}
      </div>

      {/* Divider */}
      <div style={{ height: "1px", background: "rgba(255,255,255,0.05)" }} />

      {/* Item list */}
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        {items.map((item) => (
          <AddOnCard
            key={item.id}
            id={item.id}
            name={item.name}
            emoji={item.emoji}
            description={item.description}
            pricePerDay={item.pricePerDay}
            isAdded={hasAddon(item.id)}
            onToggle={() => toggleAddon(item.id)}
            accent={accent}
          />
        ))}
      </div>
    </div>
  );
}

// ─── AddOnZones (exported) ─────────────────────────────────────────

export default function AddOnZones() {
  return (
    <section
      style={{ padding: "0 16px 32px" }}
      aria-label="Lifestyle add-ons"
    >
      {/* Section heading */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          margin: "0 0 16px",
          padding: "16px 0 0",
        }}
      >
        <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.05)" }} />
        <span
          className="section-label"
          style={{ flexShrink: 0 }}
        >
          ✨ Lifestyle Add-ons
        </span>
        <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.05)" }} />
      </div>

      {/* 4-column zone grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "12px",
        }}
      >
        {ZONES.map((zone) => (
          <ZoneSection key={zone.id} {...zone} />
        ))}
      </div>

      {/* Footer note */}
      <p
        style={{
          textAlign: "center",
          fontSize: "10px",
          color: "var(--text-muted)",
          fontFamily: "var(--font-mono)",
          marginTop: "16px",
        }}
      >
        All add-ons are delivered with your workspace package 🌴
      </p>
    </section>
  );
}
