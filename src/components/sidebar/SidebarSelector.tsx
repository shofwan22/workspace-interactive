"use client";

import { useWorkspace } from "@/contexts/WorkspaceContext";
import { DESKS, CHAIRS, ACCESSORIES } from "@/lib/catalogue";
import { cn, formatIDR } from "@/lib/utils";
import type { DeskVariant, ChairVariant, AccessoryId, CatalogueItem } from "@/types/workspace";

interface SelectorCardProps {
  item: CatalogueItem;
  isActive: boolean;
  onSelect: () => void;
  badgeText?: string;
}

function SelectorCard({ item, isActive, onSelect, badgeText }: SelectorCardProps) {
  return (
    <button
      onClick={onSelect}
      aria-pressed={isActive}
      className={cn(
        "group flex items-start gap-3.5 w-full p-4 text-left rounded-xl transition-all duration-200 border cursor-pointer",
        isActive
          ? "border-[var(--accent-primary)] bg-[rgba(5,150,105,0.04)] shadow-[0_2px_8px_rgba(5,150,105,0.05)]"
          : "border-[var(--brand-600)] bg-[#ffffff] hover:border-zinc-300 hover:bg-zinc-50"
      )}
    >
      {/* Icon slot */}
      <div
        className={cn(
          "flex items-center justify-center w-9 h-9 rounded-lg text-lg transition-transform duration-200 shrink-0 border",
          isActive
            ? "bg-[rgba(5,150,105,0.1)] border-[rgba(5,150,105,0.25)] scale-105"
            : "bg-[var(--brand-700)] border-[var(--brand-600)] group-hover:scale-105"
        )}
      >
        {item.emoji}
      </div>

      {/* Info details */}
      <div className="flex-1 min-w-0 flex flex-col gap-0.5">
        <div className="flex items-center justify-between gap-1">
          <span
            className={cn(
              "text-xs font-semibold truncate transition-colors duration-200",
              isActive ? "text-[var(--accent-primary)] font-bold" : "text-[var(--text-primary)]"
            )}
          >
            {item.name}
          </span>
          
          {/* Custom tags (popular, pro, new) */}
          {(item.tag || badgeText) && (
            <span
              className={cn(
                "px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider font-mono shrink-0",
                isActive
                  ? "bg-[var(--accent-primary)] text-white"
                  : item.tag === "popular"
                  ? "bg-amber-100 text-amber-800 border border-amber-200"
                  : item.tag === "pro"
                  ? "bg-zinc-900 text-white"
                  : "bg-teal-100 text-teal-800 border border-teal-200"
              )}
            >
              {badgeText ?? item.tag}
            </span>
          )}
        </div>

        <p className="text-[10px] text-[var(--text-secondary)] leading-normal line-clamp-2">
          {item.description}
        </p>

        <span
          className={cn(
            "text-[10px] font-mono font-semibold mt-1",
            isActive ? "text-[var(--accent-primary)]" : "text-[var(--text-secondary)]"
          )}
        >
          {formatIDR(item.pricePerDay)}/day
        </span>
      </div>

      {/* Selection Circle indicator */}
      <div
        className={cn(
          "w-4 h-4 rounded-full flex items-center justify-center border text-[9px] shrink-0 font-bold transition-all duration-200",
          isActive
            ? "bg-[var(--accent-primary)] border-[var(--accent-primary)] text-white scale-110"
            : "border-zinc-300 bg-white text-transparent group-hover:border-zinc-400"
        )}
      >
        ✓
      </div>
    </button>
  );
}

export default function SidebarSelector() {
  const { state, selectDesk, selectChair, toggleAccessory } = useWorkspace();

  return (
    <div className="flex flex-col h-full" style={{ padding: "16px 12px" }}>
      {/* Selector header */}
      <div
        className="flex items-center gap-2"
        style={{ marginBottom: "20px", paddingBottom: "14px", borderBottom: "1px solid var(--brand-600)" }}
      >
        <span className="section-label">Equipment Selector</span>
      </div>

      {/* Core selection lists */}
      <div className="flex flex-col gap-6 overflow-y-auto pr-1 flex-1">
        {/* Category: Desks */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "var(--accent-primary)" }}
            />
            <span className="section-label">Desks</span>
            <span className="text-[9px] text-[var(--text-muted)] font-mono ml-auto">(Pick 1)</span>
          </div>

          <div className="flex flex-col gap-3">
            {DESKS.map((item) => (
              <SelectorCard
                key={item.id}
                item={item}
                isActive={state.desk === item.id}
                onSelect={() => selectDesk(item.id as DeskVariant)}
              />
            ))}
          </div>
        </div>

        {/* Category: Chairs */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "var(--accent-secondary)" }}
            />
            <span className="section-label">Chairs</span>
            <span className="text-[9px] text-[var(--text-muted)] font-mono ml-auto">(Pick 1)</span>
          </div>

          <div className="flex flex-col gap-3">
            {CHAIRS.map((item) => (
              <SelectorCard
                key={item.id}
                item={item}
                isActive={state.chair === item.id}
                onSelect={() => selectChair(item.id as ChairVariant)}
              />
            ))}
          </div>
        </div>

        {/* Category: Accessories */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "var(--accent-tertiary)" }}
            />
            <span className="section-label">Accessories</span>
            <span className="text-[9px] text-[var(--text-muted)] font-mono ml-auto">(Toggle multiple)</span>
          </div>

          <div className="flex flex-col gap-3">
            {ACCESSORIES.map((item) => (
              <SelectorCard
                key={item.id}
                item={item}
                isActive={state.accessories.has(item.id as AccessoryId)}
                onSelect={() => toggleAccessory(item.id as AccessoryId)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
