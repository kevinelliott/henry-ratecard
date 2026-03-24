import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Service {
  name: string;
  description: string;
  price: string;
  unit: string; // "per hour", "per project", "per month", etc.
}

export interface SocialLinks {
  twitter?: string;
  linkedin?: string;
  github?: string;
  website?: string;
  dribbble?: string;
  behance?: string;
}

export interface RateCard {
  id: string;
  slug: string;
  edit_token: string;
  name: string;
  title: string;
  tagline: string;
  avatar_color: string;
  currency: string;
  availability: string;
  services: Service[];
  contact_email: string;
  contact_url: string;
  social_links: SocialLinks;
  is_pro: boolean;
  view_count: number;
  created_at: string;
}
