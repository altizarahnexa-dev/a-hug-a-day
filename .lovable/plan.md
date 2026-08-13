# Product CMS Upgrade Plan

This plan refactors the Enkindle website to be entirely database-driven, allowing for full management of products, images, and editorial content from the Admin Panel without code changes.

## User Review Required

> [!IMPORTANT]
> The current WhatsApp order flow logs inquiries to the `inquiries` table and uses the product's custom message template from the database.

## Proposed Changes

### Database & Schema
- Added editorial fields to `products`: `editorial_story`, `show_description`, `show_scent_journey`, etc.
- Standardized image management with `is_primary` and `sort_order` in `product_images`.

### Admin Panel Improvements
- **Advanced Image Manager**: Upload multiple image URLs (future-proofed for storage), toggle primary image, and drag-and-drop to reorder.
- **Dynamic Content Sections**: Added editors for:
  - Scent Journey (Notes & Icons)
  - Ritual Guide (Steps)
  - Flavor List (Niche categories)
  - Specifications (Volume, Burn Time, etc.)
- **Visibility Controls**: Toggle specific frontend sections (e.g., hide "Flavor List" for certain candles) directly from the dashboard.

### Frontend Refactor
- `src/pages/Product.tsx` now fetches the complete product graph from the database.
- Implemented `iconMap` to support Lucide icons specified in the database (e.g., `Flame`, `Leaf`, `Clock`).
- Sections now render dynamically based on database visibility toggles.

## Technical Details

### Database Migrations
- Using existing `products` and related tables.
- Relations: `product_images`, `product_features`, `product_scent_journey`, `product_rituals`, `product_flavors`, `product_highlights`, `product_specs`, `product_perfect_for`.

### Components
- **AdminProductEdit**: Major overhaul with `framer-motion`'s `Reorder` component for intuitive UI.
- **Product Page**: Fully decoupled from static assets, using the database as the single source of truth.

## Verification Plan

- [ ] Test creating a new product with multiple images and scent notes.
- [ ] Verify that toggling a section's visibility in Admin immediately reflects on the public product page.
- [ ] Confirm reordering images in Admin updates the gallery sequence on the product page.
- [ ] Test the WhatsApp order flow with dynamic product names and quantities.
