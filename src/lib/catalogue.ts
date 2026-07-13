import type { CatalogueItem, RentalPeriod } from "@/types/workspace";

/**
 * Equipment catalogue — single source of truth for all rentable items.
 * Prices are in IDR (Indonesian Rupiah) × 1000 = actual price.
 * e.g. 150 = IDR 150,000
 */
export const DESKS: CatalogueItem[] = [
  {
    id: "standing",
    name: "Standing Desk",
    description: "Electric height-adjustable, dual-motor, memory presets",
    pricePerDay: 150,
    pricePerWeek: 800,
    pricePerMonth: 2500,
    category: "desk",
    emoji: "🖥️",
    tag: "popular",
  },
  {
    id: "standard",
    name: "Standard Desk",
    description: "Solid bamboo top, clean minimal profile, cable grommet",
    pricePerDay: 80,
    pricePerWeek: 450,
    pricePerMonth: 1400,
    category: "desk",
    emoji: "🪵",
  },
  {
    id: "l-shaped",
    name: "L-Shaped Desk",
    description: "Corner desk, dual workspace zones, extra surface area",
    pricePerDay: 120,
    pricePerWeek: 650,
    pricePerMonth: 2000,
    category: "desk",
    emoji: "📐",
    tag: "pro",
  },
];

export const CHAIRS: CatalogueItem[] = [
  {
    id: "ergonomic",
    name: "Ergonomic Chair",
    description: "Herman Miller-style lumbar support, breathable mesh",
    pricePerDay: 100,
    pricePerWeek: 550,
    pricePerMonth: 1800,
    category: "chair",
    emoji: "🪑",
    tag: "popular",
  },
  {
    id: "gaming",
    name: "Gaming Chair",
    description: "Racing-style bucket seat, neck & lumbar pillows",
    pricePerDay: 90,
    pricePerWeek: 480,
    pricePerMonth: 1500,
    category: "chair",
    emoji: "🎮",
  },
  {
    id: "stool",
    name: "Active Stool",
    description: "Balance stool, wobble base, posture training",
    pricePerDay: 60,
    pricePerWeek: 320,
    pricePerMonth: 950,
    category: "chair",
    emoji: "⚖️",
    tag: "new",
  },
];

export const ACCESSORIES: CatalogueItem[] = [
  {
    id: "monitor-27",
    name: '27" 4K Monitor',
    description: "IPS, 144Hz, USB-C, height adjustable stand",
    pricePerDay: 120,
    pricePerWeek: 650,
    pricePerMonth: 2000,
    category: "accessory",
    emoji: "🖥️",
    tag: "popular",
  },
  {
    id: "monitor-32",
    name: '32" QHD Monitor',
    description: "VA panel, HDR600, curved, VESA mount compatible",
    pricePerDay: 150,
    pricePerWeek: 800,
    pricePerMonth: 2500,
    category: "accessory",
    emoji: "🖥️",
  },
  {
    id: "monitor-ultrawide",
    name: "Ultrawide 34\" Monitor",
    description: "21:9 ratio, IPS, perfect for multitaskers",
    pricePerDay: 200,
    pricePerWeek: 1100,
    pricePerMonth: 3500,
    category: "accessory",
    emoji: "📺",
    tag: "pro",
  },
  {
    id: "keyboard-mechanical",
    name: "Mechanical Keyboard",
    description: "TKL, cherry MX brown switches, RGB backlit",
    pricePerDay: 40,
    pricePerWeek: 200,
    pricePerMonth: 600,
    category: "accessory",
    emoji: "⌨️",
  },
  {
    id: "keyboard-wireless",
    name: "Wireless Keyboard",
    description: "Logitech MX Keys, multi-device, backlit",
    pricePerDay: 35,
    pricePerWeek: 180,
    pricePerMonth: 550,
    category: "accessory",
    emoji: "⌨️",
    tag: "popular",
  },
  {
    id: "mouse-vertical",
    name: "Vertical Ergonomic Mouse",
    description: "Logitech MX Vertical, RSI prevention",
    pricePerDay: 25,
    pricePerWeek: 130,
    pricePerMonth: 400,
    category: "accessory",
    emoji: "🖱️",
  },
  {
    id: "mouse-trackpad",
    name: "Magic Trackpad",
    description: "Apple Magic Trackpad 3, multi-touch gestures",
    pricePerDay: 30,
    pricePerWeek: 160,
    pricePerMonth: 480,
    category: "accessory",
    emoji: "🔲",
    tag: "new",
  },
  {
    id: "webcam-4k",
    name: "4K Webcam",
    description: "Sony AI-powered, auto-framing, low-light optimized",
    pricePerDay: 50,
    pricePerWeek: 260,
    pricePerMonth: 800,
    category: "accessory",
    emoji: "📷",
    tag: "popular",
  },
  {
    id: "mic-condenser",
    name: "USB Condenser Mic",
    description: "Blue Yeti-style, cardioid, pop filter included",
    pricePerDay: 45,
    pricePerWeek: 240,
    pricePerMonth: 700,
    category: "accessory",
    emoji: "🎙️",
  },
  {
    id: "ring-light",
    name: "Ring Light 18\"",
    description: "Bi-color temp, adjustable brightness, phone mount",
    pricePerDay: 35,
    pricePerWeek: 180,
    pricePerMonth: 550,
    category: "accessory",
    emoji: "💡",
  },
  {
    id: "laptop-stand",
    name: "Laptop Stand",
    description: "Adjustable aluminium, ergonomic neck angle",
    pricePerDay: 20,
    pricePerWeek: 100,
    pricePerMonth: 300,
    category: "accessory",
    emoji: "💻",
  },
  {
    id: "cable-management",
    name: "Cable Management Kit",
    description: "Cable trays, velcro ties, desk grommets set",
    pricePerDay: 15,
    pricePerWeek: 75,
    pricePerMonth: 200,
    category: "accessory",
    emoji: "🔌",
  },
  {
    id: "desk-mat",
    name: "XXL Desk Mat",
    description: "90×45cm, non-slip, stitched edges, Bali pattern",
    pricePerDay: 10,
    pricePerWeek: 50,
    pricePerMonth: 150,
    category: "accessory",
    emoji: "🗃️",
    tag: "new",
  },
  {
    id: "usb-hub",
    name: "12-in-1 USB Hub",
    description: "USB-C 100W PD, 4K HDMI, SD card, ethernet",
    pricePerDay: 30,
    pricePerWeek: 155,
    pricePerMonth: 480,
    category: "accessory",
    emoji: "🔋",
  },
];

// Convenience lookup maps
export const DESK_MAP = Object.fromEntries(DESKS.map((d) => [d.id, d]));
export const CHAIR_MAP = Object.fromEntries(CHAIRS.map((c) => [c.id, c]));
export const ACCESSORY_MAP = Object.fromEntries(ACCESSORIES.map((a) => [a.id, a]));

// ─── Rental Periods ──────────────────────────────────────────────

export const RENTAL_PERIODS: RentalPeriod[] = [
  { duration: "day", label: "Daily", multiplier: 1 },
  { duration: "week", label: "Weekly", multiplier: 7 },
  { duration: "month", label: "Monthly", multiplier: 30 },
];

// ─── Bulk Discount Rules ────────────────────────────────────────

export function getBulkDiscount(itemCount: number): number {
  if (itemCount >= 8) return 0.15;
  if (itemCount >= 5) return 0.1;
  if (itemCount >= 3) return 0.05;
  return 0;
}

// ─── Add-On Lifestyle Items ──────────────────────────────────────

import type { AddOnItem } from "@/types/workspace";

export const ADDONS: AddOnItem[] = [
  // Canvas-level
  {
    id: "plant",
    name: "Tropical Plant",
    emoji: "🌿",
    description: "A lush tropical plant to bring Bali vibes to your desk",
    zone: "canvas",
    pricePerDay: 10,
    pricePerWeek: 50,
    pricePerMonth: 150,
  },
  // Coffee Station
  {
    id: "coffee-machine",
    name: "Espresso Machine",
    emoji: "☕",
    description: "Bean-to-cup espresso machine, daily fresh beans included",
    zone: "coffee",
    pricePerDay: 60,
    pricePerWeek: 320,
    pricePerMonth: 950,
  },
  {
    id: "smoothie-blender",
    name: "Smoothie Blender",
    emoji: "🧃",
    description: "High-power blender, perfect for tropical fruit smoothies",
    zone: "coffee",
    pricePerDay: 30,
    pricePerWeek: 160,
    pricePerMonth: 480,
  },
  // Outdoor Gear
  {
    id: "surfboard",
    name: "Surfboard",
    emoji: "🏄",
    description: "7ft mid-length board, ideal for Canggu or Seminyak breaks",
    zone: "outdoor",
    pricePerDay: 80,
    pricePerWeek: 420,
    pricePerMonth: 1200,
  },
  {
    id: "motorcycle",
    name: "Scooter / Motorbike",
    emoji: "🛵",
    description: "125cc automatic scooter, helmet included, full insurance",
    zone: "outdoor",
    pricePerDay: 70,
    pricePerWeek: 380,
    pricePerMonth: 1100,
  },
  // Relax Zone
  {
    id: "bean-bag",
    name: "Giant Bean Bag",
    emoji: "🛋️",
    description: "Oversized lounger, waterproof cover, perfect for villa gardens",
    zone: "relax",
    pricePerDay: 35,
    pricePerWeek: 180,
    pricePerMonth: 550,
  },
  {
    id: "yoga-mat",
    name: "Yoga Mat + Block Set",
    emoji: "🧘",
    description: "Premium 6mm mat, 2 blocks, strap — Bali morning sessions ready",
    zone: "relax",
    pricePerDay: 15,
    pricePerWeek: 75,
    pricePerMonth: 200,
  },
  // Garage Space
  {
    id: "tool-shelf",
    name: "Tool Shelf & Organizer",
    emoji: "🔧",
    description: "Wall-mounted organizer with full tool set for makers & tinkerers",
    zone: "garage",
    pricePerDay: 40,
    pricePerWeek: 210,
    pricePerMonth: 650,
  },
  {
    id: "storage-box",
    name: "Heavy Duty Storage Box",
    emoji: "📦",
    description: "60L weatherproof storage, lockable, great for gear-heavy nomads",
    zone: "garage",
    pricePerDay: 20,
    pricePerWeek: 100,
    pricePerMonth: 300,
  },
];

export const ADDON_MAP = Object.fromEntries(ADDONS.map((a) => [a.id, a]));

