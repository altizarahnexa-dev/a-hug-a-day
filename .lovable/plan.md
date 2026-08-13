# Plan: Upgrade Enkindle Product Detail Page to Database-Driven CMS

We will transform the Enkindle product page into a fully dynamic experience managed entirely from the Admin panel. This involves database schema enhancements, a new robust Admin image/gallery manager, and refactoring the public Product page to use the database as its single source of truth.

## User Review Required

> [!IMPORTANT]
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
