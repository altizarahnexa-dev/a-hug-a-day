# Backend Integration Plan - Enkindle

Implement a secure, production-ready backend for Enkindle using Lovable Cloud (Supabase). This includes a luxury-aesthetic admin dashboard, product management (CRUD), and dynamic frontend integration while preserving all existing UI and functionality.

## Technical Details

### Database Schema
- `profiles`: User profiles linked to `auth.users`.
- `user_roles`: Role management (`admin`, `user`) with security-definer function `has_role`.
- `products`: Core product data (name, slug, price, description, etc.).
- `product_images`: Multiple gallery images per product.
- `product_features`: Icon-based feature highlights.
- `product_scent_journey`: Olfactory timeline notes.
- `product_specs`: Technical specifications.
- `product_perfect_for`: Use-case tags.
- `flavor_list`: Olfactory profiles (Social Bride, Pearl Bloom, etc.).
- `orders`: Inquiry tracking from WhatsApp clicks.

### Storage
- `product-images` bucket: Permanent storage for all uploaded assets.

### Authentication & Authorization
- Supabase Auth (Email/Password + Google).
- Row Level Security (RLS) on all tables.
- Public read access for products, images, etc.
- Admin-only write access via `has_role` check.

### Admin Dashboard
- Separate layout/routes under `/admin`.
- Protected by `has_role(auth.uid(), 'admin')`.
- Full CRUD interface for all product data and media.

## Implementation Steps

### 1. Database & Security
- [ ] Create migrations for all tables (schema, RLS, grants).
- [ ] Implement `user_roles` and `has_role` security-definer function.
- [ ] Set up `profiles` table and triggers.
- [ ] Configure Supabase Storage bucket `product-images`.

### 2. Admin Infrastructure
- [ ] Create `src/pages/admin/` directory.
- [ ] Implement `AdminLayout` and `AdminNav`.
- [ ] Implement `AdminLogin` and protected route guards.
- [ ] Implement `AdminDashboard` (overview, stats).

### 3. Product Management (Admin)
- [ ] Implement `ProductList` with search/filters/sorting.
- [ ] Implement `ProductForm` (Create/Edit) supporting all fields (descriptions, prices, gallery, features, scent journey, specs, perfect for, flavor list).
- [ ] Integrate Supabase Storage for image uploads.
- [ ] Implement Publish/Unpublish and Featured toggles.
- [ ] Implement drag-and-drop sort order.

### 4. Inquiry Tracking
- [ ] Implement `OrderList` in admin to view WhatsApp-driven inquiries.
- [ ] Update frontend WhatsApp buttons to log inquiries before redirecting.

### 5. Frontend Integration
- [ ] Refactor `src/pages/Product.tsx` to fetch data from Supabase.
- [ ] Refactor `src/pages/Collection.tsx` and `src/pages/Search.tsx` to fetch from Supabase.
- [ ] Implement loading states and error handling/graceful fallback.
- [ ] Migrate existing hardcoded products from `src/data/products.ts` into the database.

### 6. Verification
- [ ] Test end-to-end admin flows (Auth, CRUD, Media).
- [ ] Verify frontend rendering across all devices.
- [ ] Ensure WhatsApp links and existing features are intact.
- [ ] Run production build and resolve errors.
