import { supabase } from "@/integrations/supabase/client";

/**
 * Resolves a product image URL.
 * Handles:
 * 1. Absolute URLs (http/https)
 * 2. Local asset paths (/src/assets/...)
 * 3. Supabase Storage paths (product-slug/filename.jpg)
 */
export const resolveImageUrl = (path: string | null | undefined): string => {
  if (!path) return "/placeholder.svg";
  
  // 1. Absolute URLs
  if (path.startsWith("http")) {
    return path;
  }
  
  // 2. Local assets
  if (path.startsWith("/src/assets") || path.startsWith("@/assets")) {
    // In production builds, relative paths starting with /src/assets might need to be resolved
    // or handled by the bundler. For Vite dev server, /src/assets works.
    return path.replace("@/", "/src/");
  }
  
  // 3. Supabase Storage (if it doesn't look like a local path)
  if (!path.startsWith("/")) {
    const { data } = supabase.storage.from("products").getPublicUrl(path);
    return data.publicUrl;
  }

  return path;
};
