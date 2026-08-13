import { supabase } from "@/integrations/supabase/client";

/**
 * Resolves a product image URL.
 * Handles:
 * 1. Absolute URLs (http/https)
 * 2. Local asset paths (/src/assets/...)
 * 3. Supabase Storage paths (product-slug/filename.jpg)
 */
export const resolveImageUrl = (path: string | null | undefined): string => {
  if (!path || typeof path !== 'string') return "/placeholder.svg";
  
  const trimmedPath = path.trim();
  if (!trimmedPath) return "/placeholder.svg";

  // 1. Absolute URLs
  if (trimmedPath.startsWith("http")) {
    return trimmedPath;
  }
  
  // 2. Local assets
  // If it starts with /src/assets, @/assets, or /assets
  if (trimmedPath.startsWith("/src/assets") || trimmedPath.startsWith("@/assets") || trimmedPath.startsWith("/assets")) {
    return trimmedPath.replace("@/", "/src/");
  }
  
  // 3. Special handling for old Lovable proxy URLs if they leak in
  if (trimmedPath.includes("/__l5e/assets-v1/")) {
    return trimmedPath;
  }

  // 4. Supabase Storage (if it's a relative path and doesn't look like a local dev path)
  // Logic: If it doesn't start with / and isn't a URL, it's likely a storage path 'bucket/file' or just 'file'
  if (!trimmedPath.startsWith("/")) {
    try {
      const { data } = supabase.storage.from("products").getPublicUrl(trimmedPath);
      return data.publicUrl;
    } catch (e) {
      console.error("Error resolving Supabase URL:", e);
      return "/placeholder.svg";
    }
  }

  return trimmedPath;
};

