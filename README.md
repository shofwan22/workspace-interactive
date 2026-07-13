# 🌴 monis.rent — Interactive Workspace Designer

Welcome to the **monis.rent Interactive Workspace Designer**, a premium web builder application engineered for digital nomads and startups relocating to Bali. This tool enables users to visually curate, customize, and calculate their perfect remote office setups (including desks, ergonomic chairs, accessories, and thematic lifestyle add-ons) and receive an instant rental quote for delivery.

Designed with high visual fidelity and smooth interactivity, the application transitions away from static grids to create an immersive, dynamic workspace builder.

---

## 🛠️ Tech Stack & Architecture Choices

The core technologies were chosen to provide a modern, performant, and reliable frontend skeleton matching senior engineering standards:

*   **Next.js (App Router) & React 19**: Selected for efficient routing, instant server-side bootstrapping, and excellent SEO capability. It acts as a lightweight shell to serve our client-side interactive builder.
*   **TypeScript**: Ensures strict typing across all catalogue products, configuration states, duration-based pricing, and callback properties.
*   **Lightweight React State Management (`Context API`)**: Rather than adding heavy external state machines like Redux, a centralized `WorkspaceContext` manages the interactive builder. It exposes:
    *   Single-selection states (`desk`, `chair`).
    *   Multi-selection sets (`accessories`, `addons`).
    *   Billing duration toggles (`duration`).
    *   O(1) real-time computed pricing selectors.
*   **Tailwind CSS (v4)**: Utilized to build a clean, consistent design system. Reusable CSS custom properties serve as tokens for background shades, text colors, and transition times, ensuring absolute theme coherence.

---

## 🎨 Design Strategy: Tropical Light Mode Vibe

To reflect the authentic brand identity of **monis.rent** and pay homage to its beautiful tropical setting, the visual design was overhauled from a muddy neon dark mode to a premium **Bali Digital Nomad Light Mode** theme:

*   **Color Palette & Contrasts**: Replaced low-contrast gradients with a clean, sandy off-white background (`stone-50` / `#f9f8f6`), solid white panel cards, slate-zinc text (`zinc-900`/`zinc-600`), and a crisp border system (`zinc-200`) providing modern card surfaces.
*   **Bali Leaf Green Accents**: Selection badges, active states, indicators, and list counters utilize a vibrant tropical emerald green (`#059669`) and teal (`#0d9488`), offering a clean and organic aesthetic.
*   **Sunlight Bloom & Vignette**: The central canvas features a warm parchment floor (`#ede9e0`) layered with an active sunlight bloom in the top-right corner and a bottom shadow vignette to add 3D depth.
*   **Dashed Overlays & Slot Cards**: Equipment panels use structured slot boundaries (dashed borders, empty icons, and clean alignments) to emulate a designer blueprint dashboard rather than a standard product list.

---

## ✨ Key Features Implemented

1.  **Granular Selector Sidebar**: Seamless selection for Desks and Chairs (exclusively one active of each) and peripheral Accessories (monitors, keyboards, vertical mice, ring lights, condenser microphones, USB hubs) with instant active state highlighting.
2.  **Live Canvas Scene Renderer**: As items are toggled in the sidebar, they are injected into the 3D-esque CSS desk canvas using absolute layering. Accessories like monitors, plant additions, keyboard setups, and lamps appear dynamically on the desk with smooth entrance springs.
3.  **Thematic Bali Add-on Grid**: Renders specialized lifestyle zones (Coffee Station, Outdoor Gear, Relax Zone, Garage Space) with local perks like Surfboards, Smoothie Blenders, Scooters, and Bean Bags, styled with subtle Category-themed active tints.
4.  **Flexible Billing Duration Cycle**: A Daily/Weekly/Monthly selector toggles active durations instantly, shifting unit rates into discounted weekly and monthly pricing tiers defined in the catalogue.
5.  **Smart Pricing & Bulk Discount Matrix**: Sums up subtotals in real-time, applying an automatic bulk discount (up to 15% off) when a higher volume of accessories is bundled together.
6.  **Granular Deletion & State Reset**: Supports individual removals from the right setup summary column and a master "✕ Clear all" override to reset the entire workspace back to empty.

---

## 📈 Future Considerations & Scaling

If given more time, the following improvements would elevate the platform to a production-grade product:

*   **Framer Motion & dnd-kit Integration**: Upgrade the scene rendering from absolute toggle positions to a full drag-and-drop workspace layout. Users could physically slide monitors, lamps, and keyboards around the desk with custom collision constraints.
*   **Headless CMS Syncing**: Move the static catalogue from `catalogue.ts` to a headless CMS (like Sanity or Strapi). This would let monis.rent managers update equipment photos, rates, stock levels, and discount policies dynamically without code redeployments.
*   **Local Storage Persistence**: Implement auto-save checks in the context using local storage so digital nomads don't lose their customized villa office setups if their internet drops or they refresh the browser.
*   **Extended 3D Orbit Viewer**: Introduce a Three.js / React Three Fiber canvas to render the desk and items in a full 3D orbital space, allowing nomads to rotate and inspect their setups from every angle.
