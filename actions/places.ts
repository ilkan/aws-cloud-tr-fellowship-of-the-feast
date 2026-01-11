'use server';

import { Venue, Coordinates } from '@/lib/types';

interface GooglePlaceResult {
  place_id: string;
  name: string;
  vicinity?: string;
  formatted_address?: string;
  geometry: {
    location: {
      lat: number;
      lng: number;
    };
  };
  rating?: number;
  user_ratings_total?: number;
  price_level?: number;
  opening_hours?: {
    open_now?: boolean;
  };
  photos?: Array<{
    photo_reference: string;
  }>;
  types?: string[];
}

interface GooglePlacesResponse {
  results: GooglePlaceResult[];
  status: string;
  error_message?: string;
}

// LOTR-themed name prefixes and suffixes
const fantasyPrefixes = [
  'The Prancing', 'The Green', 'The Golden', 'The Silver',
  'The Wandering', 'The Merry', 'The Dancing', 'The Singing',
  'The Hobbit', 'The Elven', 'The Dwarven', 'The Shire'
];

const fantasySuffixes = {
  restaurant: ['Feast Hall', 'Kitchen', 'Hearth', 'Table', 'Pantry', 'Banquet'],
  bar: ['Tavern', 'Inn', 'Alehouse', 'Pub', 'Dragon', 'Pony'],
  cafe: ['Brew', 'Roastery', 'Coffee House', 'Tea Room', 'Beans', 'Cup']
};

function generateFantasyName(originalName: string, type: 'restaurant' | 'bar' | 'cafe'): string {
  // Use a hash of the original name to get consistent fantasy names
  const hash = originalName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const prefix = fantasyPrefixes[hash % fantasyPrefixes.length];
  const suffixList = fantasySuffixes[type];
  const suffix = suffixList[hash % suffixList.length];
  return `${prefix} ${suffix}`;
}

function mapPlaceTypeToVenueType(types: string[]): 'restaurant' | 'bar' | 'cafe' {
  if (types.some(t => ['bar', 'night_club', 'liquor_store'].includes(t))) {
    return 'bar';
  }
  if (types.some(t => ['cafe', 'coffee_shop', 'bakery'].includes(t))) {
    return 'cafe';
  }
  return 'restaurant';
}

function getPhotoUrl(photoReference: string): string {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  return `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photo_reference=${photoReference}&key=${apiKey}`;
}

export async function searchNearbyPlaces(
  coordinates: Coordinates,
  radius: number = 2000
): Promise<{ venues: Venue[]; error?: string }> {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  
  if (!apiKey) {
    return { venues: [], error: 'Google Maps API key not configured' };
  }

  try {
    const url = new URL('https://maps.googleapis.com/maps/api/place/nearbysearch/json');
    url.searchParams.set('location', `${coordinates.latitude},${coordinates.longitude}`);
    url.searchParams.set('radius', radius.toString());
    url.searchParams.set('type', 'restaurant');
    url.searchParams.set('key', apiKey);

    const response = await fetch(url.toString());
    const data: GooglePlacesResponse = await response.json();

    if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
      console.error('Google Places API error:', data.status, data.error_message);
      return { venues: [], error: data.error_message || `API error: ${data.status}` };
    }

    const venues: Venue[] = data.results
      .filter(place => place.geometry?.location)
      .slice(0, 20)
      .map(place => {
        const type = mapPlaceTypeToVenueType(place.types || []);
        return {
          id: place.place_id,
          name: generateFantasyName(place.name, type),
          originalName: place.name,
          type,
          coordinates: {
            latitude: place.geometry.location.lat,
            longitude: place.geometry.location.lng,
          },
          address: place.vicinity || place.formatted_address || 'Unknown Address',
          rating: place.rating || 0,
          userRatingsTotal: place.user_ratings_total || 0,
          priceLevel: place.price_level,
          isOpen: place.opening_hours?.open_now,
          photoUrl: place.photos?.[0]?.photo_reference 
            ? getPhotoUrl(place.photos[0].photo_reference)
            : undefined,
          reviews: [], // Reviews would require additional API calls
        };
      });

    return { venues };
  } catch (error) {
    console.error('Error fetching places:', error);
    return { venues: [], error: 'Failed to fetch nearby places' };
  }
}
