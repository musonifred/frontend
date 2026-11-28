export type CurrencyCode = "USD" | "RWF" | "EUR";

export interface RatePlan {
  id: number;
  title: string;
  badge: string;
  price_multiplier: string;
  includes_breakfast: boolean;
  free_cancellation: boolean;
  pay_at_hotel: boolean;
}

export interface RoomType {
  id: number;
  name: string;
  subtitle: string;
  description: string;
  max_adults: number;
  max_children: number;
  size_sqm: number;
  bed_type: string;
  view_type: string;
  amenities: string[];
  base_price_usd: string;
  image_url: string;
  rate_plans: RatePlan[];
  available_rooms: number;
}

export interface SearchParams {
  arrive: string;
  depart: string;
  adult: number;
  child: number;
  rooms: number;
  currency: CurrencyCode;
}