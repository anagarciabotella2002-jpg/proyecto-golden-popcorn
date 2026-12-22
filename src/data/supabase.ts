import { createClient } from '@supabase/supabase-js';
import type { FeaturedEntry } from './featuredTitles';

type TitleFields = Pick<FeaturedEntry, 'title' | 'kind' | 'genre' | 'teaser' | 'synopsis'>;

type TitleMetadataColumns = {
  director?: string | null;
  release_year?: number | null;
  release_events?: FeaturedEntry['releaseEvents'];
  letterboxd_rating?: number | null;
};

export type CatalogTitleInsert = TitleFields & TitleMetadataColumns & {
  id: string;
  is_featured?: boolean;
  backdrop_path?: string | null;
  poster_path?: string;
  original_backdrop_path?: string | null;
  original_poster_path?: string;
  cast_members?: string[];
  watch_platforms?: string[];
};

export type CatalogTitleRow = TitleFields & TitleMetadataColumns & {
  id: string;
  is_featured?: boolean;
  backdrop_path: string | null;
  poster_path: string | null;
  original_backdrop_path?: string | null;
  original_poster_path?: string | null;
  cast_members?: string[];
  watch_platforms?: string[];
  created_at: string;
};

type GenreSectionFields = {
  heading: string;
  genre: string;
  auto_include: boolean;
  title_ids: string[];
};

export type GenreSectionRow = GenreSectionFields & { id: string; created_at: string };

export type CatalogRatingSummary = { average_score: number | null; vote_count: number; user_score: number | null };

export type AdminUserRow = {
  user_id: string;
  email: string | null;
  profile_name: string | null;
  registered_at: string;
  last_access_at: string | null;
  is_admin: boolean;
};

type Database = {
  public: {
    Tables: {
      catalog_titles: {
        Row: CatalogTitleRow;
        Insert: CatalogTitleInsert;
        Update: Partial<Omit<CatalogTitleInsert, 'id'>>;
        Relationships: [];
      };
      catalog_genre_sections: {
        Row: GenreSectionRow;
        Insert: GenreSectionFields & { id: string };
        Update: Partial<GenreSectionFields>;
        Relationships: [];
      };
      catalog_favorites: {
        Row: { user_id: string; title_id: string; created_at: string };
        Insert: { user_id: string; title_id: string };
        Update: never;
        Relationships: [];
      };
      catalog_watched: {
        Row: { user_id: string; title_id: string; watched_at: string };
        Insert: { user_id: string; title_id: string };
        Update: never;
        Relationships: [];
      };
      catalog_ratings: {
        Row: { user_id: string; title_id: string; score: number };
        Insert: { user_id: string; title_id: string; score: number };
        Update: { score?: number };
        Relationships: [{
          foreignKeyName: 'catalog_ratings_watched_fkey';
          columns: ['user_id', 'title_id'];
          isOneToOne: true;
          referencedRelation: 'catalog_watched';
          referencedColumns: ['user_id', 'title_id'];
        }];
      };
    };
    Views: Record<string, never>;
    Functions: {
      get_catalog_rating: {
        Args: { p_title_id: string };
        Returns: CatalogRatingSummary[];
      };
      set_catalog_rating: {
        Args: { p_title_id: string; p_score: number | null };
        Returns: CatalogRatingSummary[];
      };
      record_account_access: {
        Args: never;
        Returns: undefined;
      };
      list_admin_users: {
        Args: { page_offset: number; page_size: number };
        Returns: AdminUserRow[];
      };
      grant_catalog_admin: {
        Args: { p_user_id: string };
        Returns: undefined;
      };
    };
  };
};

const url = import.meta.env.VITE_SUPABASE_URL?.trim();
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

function isProjectUrl(value: string) {
  try {
    const parsed = new URL(value);
    const isLocal = ['localhost', '127.0.0.1'].includes(parsed.hostname);
    return (parsed.protocol === 'https:' || (isLocal && parsed.protocol === 'http:'))
      && parsed.pathname === '/' && !parsed.search && !parsed.hash && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}

export const supabase = url && isProjectUrl(url) && key?.startsWith('sb_publishable_')
  ? createClient<Database>(url, key)
  : null;

export const catalogConfigError = !supabase && (url || key)
  ? 'Comprueba la URL del proyecto y la clave publicable de Supabase.'
  : null;
