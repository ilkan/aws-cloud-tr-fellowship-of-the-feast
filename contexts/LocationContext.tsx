'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { useGeolocation } from '@/hooks/useGeolocation';
import { LocationState } from '@/lib/types';

const LocationContext = createContext<LocationState | undefined>(undefined);

interface LocationProviderProps {
  children: ReactNode;
}

export function LocationProvider({ children }: LocationProviderProps) {
  const geolocationState = useGeolocation();

  const locationState: LocationState = {
    coordinates: geolocationState.coordinates,
    loading: geolocationState.loading,
    error: geolocationState.error,
    permissionDenied: geolocationState.permissionDenied,
  };

  return (
    <LocationContext.Provider value={locationState}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation(): LocationState {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
}