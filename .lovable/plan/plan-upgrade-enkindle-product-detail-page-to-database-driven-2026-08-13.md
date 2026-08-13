# Plan: Upgrade Enkindle Product Detail Page to Database-Driven CMS

We will transform the Enkindle product page into a fully dynamic experience managed entirely from the Admin panel. This involves database schema enhancements, a new robust Admin image/gallery manager, and refactoring the public Product page to use the database as its single source of truth.

## User Review Required

> [!IMPORTANT]
>
> - All existing product content (Rituals, Scent Journeys, Premium Details) will be migrated to the database.
> - The Admin panel will now feature a dedicated multi-section form for each product area.
> - Image management will now support drag-and-drop reordering and primary image selection.

## Proposed Changes

### Database & Backend

- Add `product_rituals` and `product_flavors` tables for product-specific guides and flavor lists.
- Enhance `products` table with `editorial_story`, `ritual_title`, `ritual_subtitle`, and `ritual_instructions`.
- Add `is_primary` to `product_images` for explicit hero image control.
- Ensure all new tables have RLS policies and appropriate GRANTS.

### Admin Panel (/admin/products)

- **Image Manager**: Implement a comprehensive gallery manager with:
  - Individual image uploads to Supabase storage.
  - Drag-and-drop reordering.
  - Primary image toggle.
  - Alt text and caption editing.
- **Content Sections**: Add specific fields for:
  - Basic Info (Subtitles, Slug, SKU, Status, Badges).
  - Rich Text Description & Editorial Story.
  - Dynamic Scent Journey (Notes, Emotion, Memory).
  - Ritual Guide (Unlimited steps with icons).
  - Premium Details (Flexible card-based specs).
  - Product-aware Flavor List.

### Public Product Page (/product/[slug])

- Refactor `src/pages/Product.tsx` to remove all remaining hardcoded content.
- Implement graceful hiding of empty sections (e.g., if a product has no flavor list or ritual guide).
- Ensure the layout, typography, and animations remain identical to the approved design.

## Technical Details

- **Framework**: React 18, Vite, Framer Motion for animations.
- **Backend**: Supabase (PostgreSQL, Storage, Auth).
- **Icons**: Lucide-React with a mapping system for dynamic icon selection in Admin.
- **Migration**: A script will seed the new tables with existing data from `src/data/products.ts` to ensure no data loss.

Before implementing the approved plan, add the following requirements to the implementation scope.

The goal is that the ENTIRE public Product Detail Page is manageable from the Admin Panel, not only the sections listed in the current plan.

Please also make these product-specific sections fully database-driven and editable from Admin:

1. WHY YOU'LL LOVE IT

- Unlimited bullet points

- Add / edit / delete / reorder

2. PRODUCT SPECIFICATIONS

- Unlimited label/value rows

- Add / edit / delete / reorder

3. PERFECT FOR

- Unlimited items/tags

- Add / edit / delete / reorder

4. REVIEWS

- Product-specific reviews

- Add / edit / delete

- Approve / hide

- Rating

- Customer name

- Review text

- Avatar

- Verified purchase status

5. RELATED PRODUCTS / CONTINUE THE RITUAL

- Manually select products

- Add / remove / reorder

- No hardcoded related products

6. CTA / ORDER

- CTA text editable

- WhatsApp number/settings manageable

- Product-specific WhatsApp order message

- Log inquiry before redirecting to WhatsApp

7. SECTION VISIBILITY

Each product must have independent ON/OFF controls for:

- Product Description

- Scent Journey

- Ritual Guide

- Premium Details

- Editorial Story

- Flavor List

- Why You'll Love It

- Product Specifications

- Perfect For

- Reviews

- Related Products

When a section is disabled or has no content, it must completely disappear without leaving an empty gap.

8. IMAGE MANAGEMENT

The Admin image manager must allow individual image:

- Upload

- Replace

- Delete

- Primary selection

- Drag/reorder

- Alt text

- Caption

Deleting/replacing one image must NOT affect other product images.

9. NO HARDCODED PRODUCT CONTENT

After migration, search Product.tsx and all related components for product-specific hardcoded content.

Remove hardcoded:

- Product names

- Product descriptions

- Scent notes

- Flavor lists

- Ritual steps

- Premium details

- Specifications

- Features

- Related products

- Editorial stories

React should only handle presentation, layout, styling and animation. Product-specific data must come from Supabase.

10. DATA SAFETY

Before migration:

- Preserve all existing product data

- Preserve all existing product images

- Preserve all existing product URLs/slugs

- Do not delete existing products

- Do not overwrite existing content incorrectly

Create a safe migration/seed process and verify the migrated records.

11. FINAL VERIFICATION

Do not claim completion until you verify at least one existing product by:

Admin → Edit Product → change several fields → Save → open public product page → confirm every changed field appears correctly.

Also verify:

- Image replacement

- Image deletion

- Image reordering

- Primary image selection

- Section visibility

- Flavor list

- Reviews

- Related products

Do NOT redesign the approved public Product Detail Page.

Do NOT change its existing visual style, typography, animations, colors or layout.

Only upgrade its data architecture and Admin manageability.