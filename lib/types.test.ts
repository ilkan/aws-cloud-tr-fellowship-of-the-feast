import { describe, it, expect } from 'vitest'
import { mockVenues } from './mockData'
import type { Venue } from './types'

describe('Types - Core Infrastructure', () => {
  it('should have mock data that conforms to Venue interface', () => {
    expect(mockVenues).toBeDefined()
    expect(Array.isArray(mockVenues)).toBe(true)
    expect(mockVenues.length).toBeGreaterThan(0)

    // Check first venue has required properties
    const venue = mockVenues[0] as Venue
    expect(venue).toHaveProperty('id')
    expect(venue).toHaveProperty('name')
    expect(venue).toHaveProperty('type')
    expect(venue).toHaveProperty('coordinates')
    expect(venue).toHaveProperty('rating')
    expect(venue).toHaveProperty('address')
    expect(venue).toHaveProperty('reviews')

    expect(typeof venue.id).toBe('string')
    expect(typeof venue.name).toBe('string')
    expect(['restaurant', 'bar', 'cafe']).toContain(venue.type)
    expect(typeof venue.rating).toBe('number')
    expect(venue.rating).toBeGreaterThanOrEqual(1)
    expect(venue.rating).toBeLessThanOrEqual(5)
  })
})