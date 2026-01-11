'use client';

import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useLocation } from '@/contexts/LocationContext';
import { useVenues } from '@/contexts/VenueContext';
import { VenueWithDistance } from '@/lib/types';
import { 
  createRingIcon, 
  createRingIconHighlighted, 
  createUserLocationIcon,
  mapIconStyles 
} from '@/lib/mapIcons';

interface MapViewProps {
  className?: string;
}

// Component to handle map updates when location or venues change
function MapController() {
  const map = useMap();
  const { coordinates } = useLocation();
  const { venues, selectedVenue } = useVenues();

  useEffect(() => {
    if (coordinates && map) {
      // Center map on user location with appropriate zoom
      map.setView([coordinates.latitude, coordinates.longitude], 14);
    }
  }, [coordinates, map]);

  return null;
}

// Component to handle venue marker clicks
function VenueMarkers() {
  const { venues, selectedVenue, setSelectedVenue } = useVenues();

  const handleMarkerClick = (venue: VenueWithDistance) => {
    setSelectedVenue(venue);
  };

  return (
    <>
      {venues.map((venue) => {
        const isSelected = selectedVenue?.id === venue.id;
        const icon = isSelected ? createRingIconHighlighted() : createRingIcon();
        
        return (
          <Marker
            key={venue.id}
            position={[venue.coordinates.latitude, venue.coordinates.longitude]}
            icon={icon}
            eventHandlers={{
              click: () => handleMarkerClick(venue),
            }}
            title={venue.name}
          />
        );
      })}
    </>
  );
}

// Component to show user location marker
function UserLocationMarker() {
  const { coordinates } = useLocation();

  if (!coordinates) return null;

  return (
    <Marker
      position={[coordinates.latitude, coordinates.longitude]}
      icon={createUserLocationIcon()}
      title="Your Location"
    />
  );
}

export default function MapView({ className = '' }: MapViewProps) {
  const { coordinates, loading, error } = useLocation();
  const [mapReady, setMapReady] = useState(false);
  const mapRef = useRef<L.Map | null>(null);

  // Inject custom icon styles
  useEffect(() => {
    const styleElement = document.createElement('style');
    styleElement.textContent = mapIconStyles;
    document.head.appendChild(styleElement);

    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);

  // Show loading state
  if (loading) {
    return (
      <div className={`flex items-center justify-center bg-parchment ${className}`}>
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-ring-gold border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-forged-iron font-cinzel">Seeking your location...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-parchment ${className}`}>
        <div className="text-center p-8">
          <p className="text-red-600 font-cinzel mb-4">Location Error</p>
          <p className="text-forged-iron">{error}</p>
        </div>
      </div>
    );
  }

  // Show message if no coordinates
  if (!coordinates) {
    return (
      <div className={`flex items-center justify-center bg-parchment ${className}`}>
        <div className="text-center p-8">
          <p className="text-forged-iron font-cinzel mb-4">Location Required</p>
          <p className="text-gray-600">Please enable location access to view the map.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <MapContainer
        center={[coordinates.latitude, coordinates.longitude]}
        zoom={14}
        className="w-full h-full"
        ref={mapRef}
        whenReady={() => setMapReady(true)}
        zoomControl={true}
        scrollWheelZoom={true}
        doubleClickZoom={true}
        dragging={true}
      >
        {/* Sepia/vintage tile layer */}
        <TileLayer
          url="https://tiles.stadiamaps.com/tiles/stamen_watercolor/{z}/{x}/{y}.jpg"
          attribution='&copy; <a href="https://stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>'
          className="sepia-filter"
        />
        
        {/* Map controller for centering */}
        <MapController />
        
        {/* User location marker */}
        <UserLocationMarker />
        
        {/* Venue markers */}
        <VenueMarkers />
      </MapContainer>

      {/* Custom CSS for sepia effect */}
      <style jsx>{`
        :global(.sepia-filter) {
          filter: sepia(0.3) contrast(1.1) brightness(1.1) hue-rotate(15deg);
        }
        
        :global(.leaflet-container) {
          background-color: var(--parchment);
        }
        
        :global(.leaflet-control-zoom) {
          border: 2px solid var(--ring-gold) !important;
          border-radius: 8px !important;
          overflow: hidden;
        }
        
        :global(.leaflet-control-zoom a) {
          background-color: var(--parchment) !important;
          color: var(--forged-iron) !important;
          border: none !important;
          font-family: 'Cinzel', serif !important;
          font-weight: 600 !important;
          transition: all 0.2s ease !important;
        }
        
        :global(.leaflet-control-zoom a:hover) {
          background-color: var(--ring-gold) !important;
          color: var(--parchment) !important;
        }
        
        :global(.leaflet-popup-content-wrapper) {
          background-color: var(--parchment) !important;
          border: 2px solid var(--ring-gold) !important;
          border-radius: 8px !important;
          box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3) !important;
        }
        
        :global(.leaflet-popup-tip) {
          background-color: var(--parchment) !important;
          border: 2px solid var(--ring-gold) !important;
        }
      `}</style>
    </div>
  );
}