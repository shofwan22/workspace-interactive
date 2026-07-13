"use client";

import { createContext, useContext, useState, useCallback, useMemo } from "react";
import type {
  WorkspaceState,
  DeskVariant,
  ChairVariant,
  AccessoryId,
  AddOnId,
  RentalDuration,
  PricingSummary,
  LineItem,
} from "@/types/workspace";
import { DESK_MAP, CHAIR_MAP, ACCESSORY_MAP, ADDON_MAP, getBulkDiscount } from "@/lib/catalogue";

// ─── Context Shape ───────────────────────────────────────────────

interface WorkspaceContextValue {
  state: WorkspaceState;
  addons: Set<AddOnId>;
  duration: RentalDuration;
  setDuration: (d: RentalDuration) => void;
  selectDesk: (variant: DeskVariant) => void;
  selectChair: (variant: ChairVariant) => void;
  toggleAccessory: (id: AccessoryId) => void;
  hasAccessory: (id: AccessoryId) => boolean;
  toggleAddon: (id: AddOnId) => void;
  hasAddon: (id: AddOnId) => boolean;
  clearAll: () => void;
  pricing: PricingSummary;
  totalItemCount: number;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

// ─── Price helpers ────────────────────────────────────────────────

function getItemPrice(
  item: { pricePerDay: number; pricePerWeek: number; pricePerMonth: number },
  duration: RentalDuration
): number {
  if (duration === "week") return item.pricePerWeek;
  if (duration === "month") return item.pricePerMonth;
  return item.pricePerDay;
}

// ─── Provider ────────────────────────────────────────────────────

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<WorkspaceState>({
    desk: null,
    chair: null,
    accessories: new Set<AccessoryId>(),
  });
  const [addons, setAddons] = useState<Set<AddOnId>>(new Set());
  const [duration, setDuration] = useState<RentalDuration>("day");

  const selectDesk = useCallback((variant: DeskVariant) => {
    setState((prev) => ({ ...prev, desk: prev.desk === variant ? null : variant }));
  }, []);

  const selectChair = useCallback((variant: ChairVariant) => {
    setState((prev) => ({ ...prev, chair: prev.chair === variant ? null : variant }));
  }, []);

  const toggleAccessory = useCallback((id: AccessoryId) => {
    setState((prev) => {
      const next = new Set(prev.accessories);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return { ...prev, accessories: next };
    });
  }, []);

  const hasAccessory = useCallback(
    (id: AccessoryId) => state.accessories.has(id),
    [state.accessories]
  );

  const toggleAddon = useCallback((id: AddOnId) => {
    setAddons((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const hasAddon = useCallback((id: AddOnId) => addons.has(id), [addons]);

  const clearAll = useCallback(() => {
    setState({ desk: null, chair: null, accessories: new Set<AccessoryId>() });
    setAddons(new Set());
  }, []);

  // ─── Pricing Computation ──────────────────────────────────────
  const pricing = useMemo<PricingSummary>(() => {
    const items: LineItem[] = [];

    if (state.desk && DESK_MAP[state.desk]) {
      const item = DESK_MAP[state.desk];
      const unitPrice = getItemPrice(item, duration);
      items.push({ id: item.id, name: item.name, emoji: item.emoji, unitPrice, total: unitPrice });
    }

    if (state.chair && CHAIR_MAP[state.chair]) {
      const item = CHAIR_MAP[state.chair];
      const unitPrice = getItemPrice(item, duration);
      items.push({ id: item.id, name: item.name, emoji: item.emoji, unitPrice, total: unitPrice });
    }

    for (const accId of state.accessories) {
      const item = ACCESSORY_MAP[accId];
      if (item) {
        const unitPrice = getItemPrice(item, duration);
        items.push({ id: item.id, name: item.name, emoji: item.emoji, unitPrice, total: unitPrice });
      }
    }

    for (const addonId of addons) {
      const item = ADDON_MAP[addonId];
      if (item) {
        const unitPrice = getItemPrice(item, duration);
        items.push({ id: item.id, name: item.name, emoji: item.emoji, unitPrice, total: unitPrice });
      }
    }

    const subtotal = items.reduce((sum, i) => sum + i.total, 0);
    const totalCount = items.length;
    const discountRate = getBulkDiscount(totalCount);
    const discount = Math.round(subtotal * discountRate);
    const total = subtotal - discount;
    const discountLabel = discountRate > 0 ? `${Math.round(discountRate * 100)}% bundle discount` : "";

    return { items, subtotal, discount, discountLabel, total, duration };
  }, [state, addons, duration]);

  const totalItemCount = useMemo(
    () => (state.desk ? 1 : 0) + (state.chair ? 1 : 0) + state.accessories.size + addons.size,
    [state, addons]
  );

  return (
    <WorkspaceContext.Provider
      value={{
        state,
        addons,
        duration,
        setDuration,
        selectDesk,
        selectChair,
        toggleAccessory,
        hasAccessory,
        toggleAddon,
        hasAddon,
        clearAll,
        pricing,
        totalItemCount,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

// ─── Hook ────────────────────────────────────────────────────────

export function useWorkspace(): WorkspaceContextValue {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error("useWorkspace must be used within <WorkspaceProvider>");
  return ctx;
}
