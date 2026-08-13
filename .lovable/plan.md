# Plan - Final Product CMS Completion & Image Pipeline Fix

Upgrade the Enkindle Product CMS to a production-ready state with a robust image pipeline and full editorial control.

## User Review Required

> [!IMPORTANT]
> I will be re-linking existing product images. Since I cannot see your local filesystem, I will use the established asset paths from the source code (e.g., `/src/assets/mosquito-candle.png`) but ensure they are correctly stored in the database. When you upload new images, they will go to Lovable Cloud Storage.

- **Image Management**: Should I auto-upload existing local assets to Supabase Storage if possible, or just ensure the paths are correct in the database for now? (Default: Ensure paths are correct and functional).

## Proposed Changes

### Database & Security
- Fix any remaining RLS issues for sub-tables.
- Ensure `GRANT` statements are complete for `authenticated` and `service_role`.
- Finalize the `products` bucket storage policies.

### Image Pipeline Completion
- Implement actual file upload in `AdminProductEdit.tsx` using `supabase.storage`.
- Replace the "Add Image URL" prompt with a proper file picker and multiple upload support.
- Implement image deletion from storage when removed from the product (optional/safe).
- Standardize image retrieval to handle both relative asset paths (for existing data) and absolute Storage URLs (for new uploads).

### Admin Product Editor Completion
- Add the "Highlights" (Why You'll Love It) multi-input editor.
- Add the "Perfect For" tag editor.
- Add the "Related Products" selector (allowing association between database products).
- Enhance the image manager with "Replace" and "Set Alt Text" functionality.

### Data Migration & Verification
- Re-run a robust migration script (via `supabase--read_query` to insert) that maps ALL 8 core products from `src/data/products.ts` to the database, ensuring no broken images.
- Verify each product's primary image is correctly flagged.

### Frontend (Public Page)
- Remove any remaining hardcoded fallbacks if data exists in the database.
- Ensure all visibility toggles are respected.
- Verify WhatsApp inquiry templates correctly log to the database.

## Technical Details

### Image URL Logic
We will use a helper function to resolve URLs:
- If it starts with `http`, use as is.
- If it starts with `/src/assets`, it's a local dev asset.
- If it's a path like `product-slug/image.jpg`, resolve via `supabase.storage.from('products').getPublicUrl(path)`.

### Relation Syncing
The `syncRelation` function will be used for all many-to-one relationships to ensure the database stays in sync with the UI state.
