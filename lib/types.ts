// Type aliases
export type VenueType = 'restaurant' | 'bar' | 'cafe';
export type SortOption = 'wisdom' | 'distance' | 'glory';
export type Locale = 'en' | 'tr';
export type ViewMode = 'map' | 'list';

// Core data interfaces
export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Review {
  id: string;
  authorName: string;
  rating: number;           // 1-5 scale
  text: string;
  date: string;
  language: Locale;
}

export interface Venue {
  id: string;
  name: string;                    // Fantasy-themed name
  originalName?: string;           // Original Google Places name
  type: 'restaurant' | 'bar' | 'cafe';  // Updated to match Google Places types
  coordinates: Coordinates;
  rating: number;                  // 1-5 scale
  userRatingsTotal: number;        // Total number of ratings from Google Places
  priceLevel?: number;             // Google Places price level (0-4)
  address: string;
  isOpen?: boolean;                // Current open status
  photoUrl?: string;               // Main photo from Google Places
  reviews: Review[];
}

export interface VenueWithDistance extends Venue {
  distance: number;         // in kilometers
}

// Oracle/AI interfaces
export interface OracleRequest {
  reviews: Review[];
  venueId: string;
}

export interface Prophecy {
  vibe: string;             // Atmosphere summary
  feast: string[];          // Top 2 recommended dishes
  warning: string | null;   // Consistent complaint (if any)
}

export interface OracleResponse {
  success: boolean;
  prophecy?: Prophecy;
  error?: string;
}

// State management interfaces
export interface LocationState {
  coordinates: Coordinates | null;
  loading: boolean;
  error: string | null;
  permissionDenied: boolean;
}

export interface VenueState {
  venues: VenueWithDistance[];
  selectedVenue: VenueWithDistance | null;
  sortOption: SortOption;
  loading: boolean;
}

export interface I18nState {
  locale: Locale;
  t: (key: string) => string;
  setLocale: (locale: Locale) => void;
}