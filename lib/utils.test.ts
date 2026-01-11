import { describe, it, expect } from 'vitest'
import { calculateDistance, sortVenues, formatDistance } from './utils'
import type { VenueWithDistance, SortOption } from './types'

describe('Utils - Core Infrastructure', () => {
  it('should calculate distance between coordinates', () => {
    const coord1 = { latitude: 41.0082, longitude: 28.9784 }
    const coord2 = { latitude: 41.0122, longitude: 28.9824 }
    
    const distance = calculateDistance(coord1, coord2)
    expect(distance).toBeGreaterThan(0)
    expect(typeof distance).toBe('number')
  })

  it('should format distance correctly', () => {
    expect(formatDistance(1.5)).toBe('1.5km')
    expect(formatDistance(0.8)).toBe('800m')
    expect(formatDistance(12.3)).toBe('12km')
  })

  it('should sort venues by distance', () => {
    const venues: VenueWithDistance[] = [
      { id: '1', name: 'Far Venue', distance: 5.0 } as VenueWithDistance,
      { id: '2', name: 'Near Venue', distance: 1.0 } as VenueWithDistance,
      { id: '3', name: 'Mid Venue', distance: 3.0 } as VenueWithDistance,
    ]

    const sorted = sortVenues(venues, 'distance' as SortOption)
    expect(sorted[0].distance).toBe(1.0)
    expect(sorted[1].distance).toBe(3.0)
    expect(sorted[2].distance).toBe(5.0)
  })
})