'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { VenueState, VenueWithDistance, SortOption, Coordinates } from '@/lib/types';
import { calculateDistance, sortVenues } from '@/lib/utils';
import { searchNearbyPlaces } from '@/actions/places';
import { useLocation } from './LocationContext';

interface VenueContextType extends VenueState {
  setSelectedVenue: (venue: VenueWithDistance | null) => void;
  setSortOption: (option: SortOption) => void;
  refreshVenues: () => void;
}

const VenueContext = createContext<VenueContextType | undefined>(undefined);

interface VenueProviderProps {
  children: ReactNode;
}

export function VenueProvider({ children }: VenueProviderProps) {
  const { coordinates } = useLocation();
  const [venues, setVenues] = useState<VenueWithDistance[]>([]);
  const [selectedVenue, setSelectedVenue] = useState<VenueWithDistance | null>(null);
  const [sortOption, setSortOption] = useState<SortOption>('wisdom');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Load venues from Google Places API when coordinates are available
  const loadVenues = async (coords: Coordinates) => {
    setLoading(true);
    setError(null);

    try {
      // Fetch venues from Google Places API via server action
      const result = await searchNearbyPlaces(coords);
      
      if (result.error) {
        setError(result.error);
        setVenues([]);
        return;
      }

      // Calculate distances for all venues
      const venuesWithDistance: VenueWithDistance[] = result.venues.map(venue => ({
        ...venue,
        distance: calculateDistance(coords, venue.coordinates)
      }));

      // Sort venues based on current sort option
      const sortedVenues = sortVenues(venuesWithDistance, sortOption);
      setVenues(sortedVenues);
    } catch (error) {
      console.error('Error loading venues from Google Places:', error);
      setError('Failed to load nearby venues. Please try again.');
      setVenues([]);
    } finally {
      setLoading(false);
    }
  };

  // Load venues when coordinates are available
  useEffect(() => {
    if (!coordinates) {
      setVenues([]);
      return;
    }

    loadVenues(coordinates);
  }, [coordinates]);

  // Sort venues when sortOption changes
  useEffect(() => {
    if (venues.length > 0) {
      const sortedVenues = sortVenues([...venues], sortOption);
      setVenues(sortedVenues);
    }
  }, [sortOption]);

  // Refresh venues function
  const refreshVenues = () => {
    if (coordinates) {
      loadVenues(coordinates);
    }
  };

  const contextValue: VenueContextType = {
    venues,
    selectedVenue,
    sortOption,
    loading,
    setSelectedVenue,
    setSortOption,
    refreshVenues,
  };

  return (
    <VenueContext.Provider value={contextValue}>
      {children}
    </VenueContext.Provider>
  );
}

export function useVenues(): VenueContextType {
  const context = useContext(VenueContext);
  if (context === undefined) {
    throw new Error('useVenues must be used within a VenueProvider');
  }
  return context;
}