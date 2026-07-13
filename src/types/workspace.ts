/**
 * Global type definitions for the monis.rent Workspace Designer
 */

// ─── Equipment Types ──────────────────────────────────────────────

export type DeskVariant = "standing" | "standard" | "l-shaped" | null;
export type ChairVariant = "ergonomic" | "gaming" | "stool" | null;

export type AccessoryId =
  | "monitor-27"
  | "monitor-32"
  | "monitor-ultrawide"
  | "keyboard-mechanical"
  | "keyboard-wireless"
  | "mouse-vertical"
  | "mouse-trackpad"
  | "webcam-4k"
  | "mic-condenser"
  | "ring-light"
  | "laptop-stand"
  | "cable-management"
  | "desk-mat"
  | "usb-hub";

// ─── Item Catalogue ───────────────────────────────────────────────

export interface CatalogueItem {
  id: string;
  name: string;
  description: string;
  pricePerDay: number;
  pricePerWeek: number;
  pricePerMonth: number;
  category: "desk" | "chair" | "accessory";
  emoji: string;
  tag?: "popular" | "new" | "pro";
}

// ─── Workspace State ──────────────────────────────────────────────

export interface WorkspaceState {
  desk: DeskVariant;
  chair: ChairVariant;
  accessories: Set<AccessoryId>;
}

// ─── Rental Duration ──────────────────────────────────────────────

export type RentalDuration = "day" | "week" | "month";

export interface RentalPeriod {
  duration: RentalDuration;
  label: string;
  multiplier: number; // multiplied against base daily rate
}

// ─── Pricing ─────────────────────────────────────────────────────

export interface LineItem {
  id: string;
  name: string;
  emoji: string;
  unitPrice: number;
  total: number;
}

export interface PricingSummary {
  items: LineItem[];
  subtotal: number;
  discount: number;
  discountLabel: string;
  total: number;
  duration: RentalDuration;
}

// ─── Add-On Lifestyle Items ───────────────────────────────────────

export type AddOnZone = "coffee" | "outdoor" | "relax" | "garage";

export type AddOnId =
  // Canvas add-ons (visible directly in the workspace scene)
  | "plant"
  // Coffee Station
  | "coffee-machine"
  | "smoothie-blender"
  // Outdoor Gear
  | "surfboard"
  | "motorcycle"
  // Relax Zone
  | "bean-bag"
  | "yoga-mat"
  // Garage Space
  | "tool-shelf"
  | "storage-box";

export interface AddOnItem {
  id: AddOnId;
  name: string;
  emoji: string;
  description: string;
  zone: AddOnZone | "canvas";
  pricePerDay: number;
  pricePerWeek: number;
  pricePerMonth: number;
}

