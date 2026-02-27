export interface Soil {
  id: number;
  name: string;
  description: string;
  resistance: number;
  resistance_display: string;
  category: string;
  image_key: string | null;
  image_url: string;
  is_deleted: boolean;
  created_at: string;
}

export interface Foundation {
  id: number;
  status: string;
  created_at: string;
  created_at_display: string;
  creator: number;
  creator_username: string;
  formed_at: string | null;
  formed_at_display: string | null;
  completed_at: string | null;
  completed_at_display: string | null;
  moderator: number | null;
  moderator_username: string | null;
  required_load: number | null;
  total_depth: number | null;
  piles_count: number | null;
}

export interface FoundationSoil {
  foundation: number;
  soil: number;
  soil_name: string;
  soil_resistance: number;
  soil_resistance_display: string;
  soil_image_url: string;
  depth: number;
}

export interface FoundationDetail extends Foundation {
  services: FoundationSoil[];
}

export interface CartIcon {
  foundation_id: number | null;
  items_count: number;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}

export interface SoilFilters {
  name?: string;
  resistance?: number;
  resistance_min?: number;
  resistance_max?: number;
}

