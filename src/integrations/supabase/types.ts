export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      _test_access: {
        Row: {
          id: number
          val: string | null
        }
        ComputedFields: never
        Insert: {
          id?: number
          val?: string | null
        }
        Update: {
          id?: number
          val?: string | null
        }
        Relationships: []
      }
      categories: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          image_url: string | null
          name: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          name: string
          slug: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          name?: string
          slug?: string
        }
        Relationships: []
      }
      collections: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          image_url: string | null
          name: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          name: string
          slug: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          name?: string
          slug?: string
        }
        Relationships: []
      }
      flavor_list: {
        Row: {
          id: string
          name: string
          notes: string
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          name: string
          notes: string
          sort_order?: number | null
        }
        Update: {
          id?: string
          name?: string
          notes?: string
          sort_order?: number | null
        }
        Relationships: []
      }
      inquiries: {
        Row: {
          created_at: string
          customer_name: string | null
          id: string
          message: string | null
          phone: string | null
          price_bdt: number | null
          product_id: string | null
          product_name: string | null
          quantity: number | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_name?: string | null
          id?: string
          message?: string | null
          phone?: string | null
          price_bdt?: number | null
          product_id?: string | null
          product_name?: string | null
          quantity?: number | null
          status?: string | null
        }
        Update: {
          created_at?: string
          customer_name?: string | null
          id?: string
          message?: string | null
          phone?: string | null
          price_bdt?: number | null
          product_id?: string | null
          product_name?: string | null
          quantity?: number | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inquiries_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_logs: {
        Row: {
          adjustment_amount: number | null
          admin_id: string | null
          created_at: string | null
          id: string
          new_quantity: number | null
          previous_quantity: number | null
          product_id: string | null
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          adjustment_amount?: number | null
          admin_id?: string | null
          created_at?: string | null
          id?: string
          new_quantity?: number | null
          previous_quantity?: number | null
          product_id?: string | null
          reason?: string | null
        }
        Update: {
          adjustment_amount?: number | null
          admin_id?: string | null
          created_at?: string | null
          id?: string
          new_quantity?: number | null
          previous_quantity?: number | null
          product_id?: string | null
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_logs_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_features: {
        Row: {
          icon_name: string | null
          id: string
          product_id: string
          sort_order: number | null
          sub_label: string | null
          top_label: string | null
        }
        ComputedFields: never
        Insert: {
          icon_name?: string | null
          id?: string
          product_id: string
          sort_order?: number | null
          sub_label?: string | null
          top_label?: string | null
        }
        Update: {
          icon_name?: string | null
          id?: string
          product_id?: string
          sort_order?: number | null
          sub_label?: string | null
          top_label?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_features_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_flavors: {
        Row: {
          category_label: string | null
          created_at: string | null
          display_number: string | null
          id: string
          name: string
          notes: string | null
          product_id: string
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          category_label?: string | null
          created_at?: string | null
          display_number?: string | null
          id?: string
          name: string
          notes?: string | null
          product_id: string
          sort_order?: number | null
        }
        Update: {
          category_label?: string | null
          created_at?: string | null
          display_number?: string | null
          id?: string
          name?: string
          notes?: string | null
          product_id?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "product_flavors_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_highlights: {
        Row: {
          content: string
          created_at: string | null
          id: string
          product_id: string
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          product_id: string
          sort_order?: number | null
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          product_id?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "product_highlights_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_images: {
        Row: {
          alt_text: string | null
          caption: string | null
          created_at: string
          id: string
          image_type: string | null
          image_url: string
          is_primary: boolean | null
          product_id: string
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          alt_text?: string | null
          caption?: string | null
          created_at?: string
          id?: string
          image_type?: string | null
          image_url: string
          is_primary?: boolean | null
          product_id: string
          sort_order?: number | null
        }
        Update: {
          alt_text?: string | null
          caption?: string | null
          created_at?: string
          id?: string
          image_type?: string | null
          image_url?: string
          is_primary?: boolean | null
          product_id?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "product_images_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_perfect_for: {
        Row: {
          id: string
          item: string
          product_id: string
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          item: string
          product_id: string
          sort_order?: number | null
        }
        Update: {
          id?: string
          item?: string
          product_id?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "product_perfect_for_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_related: {
        Row: {
          product_id: string
          related_id: string
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          product_id: string
          related_id: string
          sort_order?: number | null
        }
        Update: {
          product_id?: string
          related_id?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "product_related_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_related_related_id_fkey"
            columns: ["related_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_reviews: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          customer_name: string
          customer_role: string | null
          id: string
          is_approved: boolean | null
          is_verified: boolean | null
          product_id: string
          rating: number | null
          review_text: string
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          customer_name: string
          customer_role?: string | null
          id?: string
          is_approved?: boolean | null
          is_verified?: boolean | null
          product_id: string
          rating?: number | null
          review_text: string
          sort_order?: number | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          customer_name?: string
          customer_role?: string | null
          id?: string
          is_approved?: boolean | null
          is_verified?: boolean | null
          product_id?: string
          rating?: number | null
          review_text?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "product_reviews_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_rituals: {
        Row: {
          created_at: string | null
          description: string | null
          icon_name: string | null
          id: string
          product_id: string
          sort_order: number | null
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          icon_name?: string | null
          id?: string
          product_id: string
          sort_order?: number | null
          title: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          icon_name?: string | null
          id?: string
          product_id?: string
          sort_order?: number | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_rituals_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_scent_journey: {
        Row: {
          icon_name: string | null
          id: string
          label: string
          notes: string
          product_id: string
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          icon_name?: string | null
          id?: string
          label: string
          notes: string
          product_id: string
          sort_order?: number | null
        }
        Update: {
          icon_name?: string | null
          id?: string
          label?: string
          notes?: string
          product_id?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "product_scent_journey_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_specs: {
        Row: {
          id: string
          label: string
          product_id: string
          sort_order: number | null
          value: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          label: string
          product_id: string
          sort_order?: number | null
          value: string
        }
        Update: {
          id?: string
          label?: string
          product_id?: string
          sort_order?: number | null
          value?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_specs_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_tag_mappings: {
        Row: {
          product_id: string
          tag_id: string
        }
        ComputedFields: never
        Insert: {
          product_id: string
          tag_id: string
        }
        Update: {
          product_id?: string
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_tag_mappings_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_tag_mappings_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "product_tags"
            referencedColumns: ["id"]
          },
        ]
      }
      product_tags: {
        Row: {
          created_at: string | null
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          allow_backorders: boolean | null
          badge: string | null
          brand: string | null
          burn_time: string | null
          capacity: string | null
          care_instructions: string | null
          category: string | null
          category_id: string | null
          collection_id: string | null
          compare_at_price: number | null
          cost_price_bdt: number | null
          created_at: string
          cta_text: string | null
          description: string | null
          description_extra: Json | null
          editorial_story: string | null
          fragrance: string | null
          fragrance_mood: string | null
          id: string
          is_best_seller: boolean | null
          is_featured: boolean | null
          is_new_arrival: boolean | null
          is_published: boolean | null
          low_stock_threshold: number | null
          name: string
          perfect_for_intro: string | null
          price_bdt: number
          price_on_request: boolean | null
          product_subtitle: string | null
          product_type: string | null
          regular_price_bdt: number | null
          ritual_instructions: string | null
          ritual_subtitle: string | null
          ritual_title: string | null
          sale_price_bdt: number | null
          seo_description: string | null
          seo_keywords: string | null
          seo_title: string | null
          short_description: string | null
          short_name: string | null
          show_description: boolean | null
          show_editorial_story: boolean | null
          show_flavor_list: boolean | null
          show_perfect_for: boolean | null
          show_premium_details: boolean | null
          show_related: boolean | null
          show_reviews: boolean | null
          show_ritual_guide: boolean | null
          show_scent_journey: boolean | null
          show_specs: boolean | null
          show_why_love_it: boolean | null
          sku: string | null
          slug: string
          smoke_info: string | null
          sort_order: number | null
          status: string | null
          stock_quantity: number | null
          tagline: string | null
          track_inventory: boolean | null
          updated_at: string
          usage_instructions: string | null
          wax_type: string | null
          whatsapp_message: string | null
          why_love_it_points: string[] | null
          why_love_it_title: string | null
          why_you_love_it: string | null
          wick_type: string | null
        }
        ComputedFields: never
        Insert: {
          allow_backorders?: boolean | null
          badge?: string | null
          brand?: string | null
          burn_time?: string | null
          capacity?: string | null
          care_instructions?: string | null
          category?: string | null
          category_id?: string | null
          collection_id?: string | null
          compare_at_price?: number | null
          cost_price_bdt?: number | null
          created_at?: string
          cta_text?: string | null
          description?: string | null
          description_extra?: Json | null
          editorial_story?: string | null
          fragrance?: string | null
          fragrance_mood?: string | null
          id?: string
          is_best_seller?: boolean | null
          is_featured?: boolean | null
          is_new_arrival?: boolean | null
          is_published?: boolean | null
          low_stock_threshold?: number | null
          name: string
          perfect_for_intro?: string | null
          price_bdt?: number
          price_on_request?: boolean | null
          product_subtitle?: string | null
          product_type?: string | null
          regular_price_bdt?: number | null
          ritual_instructions?: string | null
          ritual_subtitle?: string | null
          ritual_title?: string | null
          sale_price_bdt?: number | null
          seo_description?: string | null
          seo_keywords?: string | null
          seo_title?: string | null
          short_description?: string | null
          short_name?: string | null
          show_description?: boolean | null
          show_editorial_story?: boolean | null
          show_flavor_list?: boolean | null
          show_perfect_for?: boolean | null
          show_premium_details?: boolean | null
          show_related?: boolean | null
          show_reviews?: boolean | null
          show_ritual_guide?: boolean | null
          show_scent_journey?: boolean | null
          show_specs?: boolean | null
          show_why_love_it?: boolean | null
          sku?: string | null
          slug: string
          smoke_info?: string | null
          sort_order?: number | null
          status?: string | null
          stock_quantity?: number | null
          tagline?: string | null
          track_inventory?: boolean | null
          updated_at?: string
          usage_instructions?: string | null
          wax_type?: string | null
          whatsapp_message?: string | null
          why_love_it_points?: string[] | null
          why_love_it_title?: string | null
          why_you_love_it?: string | null
          wick_type?: string | null
        }
        Update: {
          allow_backorders?: boolean | null
          badge?: string | null
          brand?: string | null
          burn_time?: string | null
          capacity?: string | null
          care_instructions?: string | null
          category?: string | null
          category_id?: string | null
          collection_id?: string | null
          compare_at_price?: number | null
          cost_price_bdt?: number | null
          created_at?: string
          cta_text?: string | null
          description?: string | null
          description_extra?: Json | null
          editorial_story?: string | null
          fragrance?: string | null
          fragrance_mood?: string | null
          id?: string
          is_best_seller?: boolean | null
          is_featured?: boolean | null
          is_new_arrival?: boolean | null
          is_published?: boolean | null
          low_stock_threshold?: number | null
          name?: string
          perfect_for_intro?: string | null
          price_bdt?: number
          price_on_request?: boolean | null
          product_subtitle?: string | null
          product_type?: string | null
          regular_price_bdt?: number | null
          ritual_instructions?: string | null
          ritual_subtitle?: string | null
          ritual_title?: string | null
          sale_price_bdt?: number | null
          seo_description?: string | null
          seo_keywords?: string | null
          seo_title?: string | null
          short_description?: string | null
          short_name?: string | null
          show_description?: boolean | null
          show_editorial_story?: boolean | null
          show_flavor_list?: boolean | null
          show_perfect_for?: boolean | null
          show_premium_details?: boolean | null
          show_related?: boolean | null
          show_reviews?: boolean | null
          show_ritual_guide?: boolean | null
          show_scent_journey?: boolean | null
          show_specs?: boolean | null
          show_why_love_it?: boolean | null
          sku?: string | null
          slug?: string
          smoke_info?: string | null
          sort_order?: number | null
          status?: string | null
          stock_quantity?: number | null
          tagline?: string | null
          track_inventory?: boolean | null
          updated_at?: string
          usage_instructions?: string | null
          wax_type?: string | null
          whatsapp_message?: string | null
          why_love_it_points?: string[] | null
          why_love_it_title?: string | null
          why_you_love_it?: string | null
          wick_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_collection_id_fkey"
            columns: ["collection_id"]
            isOneToOne: false
            referencedRelation: "collections"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          first_name: string | null
          id: string
          last_name: string | null
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          first_name?: string | null
          id: string
          last_name?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_auth_test: {
        Args: { email: string; password: string }
        Returns: Json
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
