import { Coordinates, VenueWithDistance, SortOption } from './types';

/**
 * Calculate distance between two coordinates using the Haversine formula
 * @param coord1 First coordinate point
 * @param coord2 Second coordinate point
 * @returns Distance in kilometers
 */
export function calculateDistance(coord1: Coordinates, coord2: Coordinates): number {
  const R = 6371; // Earth's radius in kilometers
  
  const lat1Rad = (coord1.latitude * Math.PI) / 180;
  const lat2Rad = (coord2.latitude * Math.PI) / 180;
  const deltaLatRad = ((coord2.latitude - coord1.latitude) * Math.PI) / 180;
  const deltaLonRad = ((coord2.longitude - coord1.longitude) * Math.PI) / 180;

  const a = 
    Math.sin(deltaLatRad / 2) * Math.sin(deltaLatRad / 2) +
    Math.cos(lat1Rad) * Math.cos(lat2Rad) *
    Math.sin(deltaLonRad / 2) * Math.sin(deltaLonRad / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  
  return R * c;
}

/**
 * Sort venues based on the specified sort option
 * @param venues Array of venues with distance information
 * @param sortOption The sorting criteria to apply
 * @returns Sorted array of venues
 */
export function sortVenues(venues: VenueWithDistance[], sortOption: SortOption): VenueWithDistance[] {
  const sortedVenues = [...venues]; // Create a copy to avoid mutating original array
  
  switch (sortOption) {
    case 'distance':
      return sortedVenues.sort((a, b) => a.distance - b.distance);
    
    case 'glory':
      return sortedVenues.sort((a, b) => b.rating - a.rating);
    
    case 'wisdom':
      // Wisdom combines rating and review count for relevance
      return sortedVenues.sort((a, b) => {
        const wisdomA = a.rating * a.reviewCount;
        const wisdomB = b.rating * b.reviewCount;
        return wisdomB - wisdomA;
      });
    
    default:
      return sortedVenues;
  }
}

/**
 * Format distance value into a localized string
 * @param km Distance in kilometers
 * @returns Formatted distance string
 */
export function formatDistance(km: number): string {
  if (km < 1) {
    // Convert to meters for distances less than 1km
    const meters = Math.round(km * 1000);
    return `${meters}m`;
  } else if (km < 10) {
    // Show one decimal place for distances less than 10km
    return `${km.toFixed(1)}km`;
  } else {
    // Round to nearest kilometer for longer distances
    return `${Math.round(km)}km`;
  }
}

/**
 * Clamp a number between min and max values
 * @param value The value to clamp
 * @param min Minimum allowed value
 * @param max Maximum allowed value
 * @returns Clamped value
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Generate a random ID string
 * @param length Length of the ID (default: 8)
 * @returns Random alphanumeric string
 */
export function generateId(length: number = 8): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Debounce function to limit the rate of function calls
 * @param func Function to debounce
 * @param wait Wait time in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}