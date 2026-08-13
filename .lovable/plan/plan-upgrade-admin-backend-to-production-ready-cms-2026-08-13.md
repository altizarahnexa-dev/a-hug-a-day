# Plan: Upgrade Admin Backend to Production-Ready CMS

We will upgrade the existing admin panel into a full e-commerce CMS, enabling complete management of products, categories, inventory, and content without code changes.

## Proposed Changes

### 1. Database & Schema Enhancements
- Create missing tables: `categories`, `collections`, `product_tags`, `inventory_logs`, `store_settings`.
- Enhance `products` table with new fields: `sku`, `status`, `sale_price`, `cost_price`, `stock_quantity`, `low_stock_threshold`, `short_description`, `why_you_love_it`, `care_instructions`, etc.
- Set up Supabase Storage bucket `product-images` and policies.

### 2. Admin Interface Upgrades
- **Sidebar**: Complete restructuring into Catalog, Orders, Content, Marketing, and Settings sections.
- **Product List**: Advanced list view with status badges, thumbnail previews, and bulk actions.
- **Product Form**: Multi-section editorial interface with rich text editing for descriptions and dynamic row management for specifications and fragrance notes.
- **Media Upload**: Drag-and-drop image management with support for multiple image types (lifestyle, thumbnail, etc.).

### 3. Frontend Integration
- Refactor `src/pages/Product.tsx` to pull all editorial content (descriptions, scent journey, specs) dynamically from the enhanced database schema.
- Update pricing logic to handle sale prices and stock availability badges.

## Technical Details

### New Tables & Schema Updates
```sql
-- Example Schema Additions
ALTER TABLE public.products ADD COLUMN sku TEXT UNIQUE;
ALTER TABLE public.products ADD COLUMN status TEXT DEFAULT 'draft';
ALTER TABLE public.products ADD COLUMN sale_price_bdt NUMERIC;
-- Add columns for all rich text fields...
```

### Storage Configuration
- Bucket: `product-images`
- Allowed MIME types: `image/png`, `image/jpeg`, `image/webp`
- Public access for reading, authenticated for uploads.

### Component Refactoring
- `AdminLayout.tsx`: Update navigation structure.
- `AdminProducts.tsx`: Implement bulk selection and advanced filtering.
- `AdminProductEdit.tsx`: Convert to multi-tab/section layout with `Field` components for all new schema fields.
