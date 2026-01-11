'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ViewMode, VenueWithDistance } from '@/lib/types';
import { useLocation } from '@/contexts/LocationContext';
import { useVenues } from '@/contexts/VenueContext';
import { useI18n } from '@/contexts/I18nContext';
import Header from '@/components/Header';
import ViewToggle from '@/components/ViewToggle';
import ListView from '@/components/ListView';
import VenueModal from '@/components/VenueModal';
import ForgingLoader from '@/components/ForgingLoader';

// Dynamically import MapView to avoid SSR issues with Leaflet
const MapView = dynamic(() => import('@/components/MapView'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full bg-parchment">
      <ForgingLoader />
    </div>
  ),
});

export default function Home() {
  const [currentView, setCurrentView] = useState<ViewMode>('list');
  const { coordinates, loading, error, permissionDenied } = useLocation();
  const { selectedVenue, setSelectedVenue } = useVenues();
  const { t } = useI18n();

  const handleVenueSelect = (venue: VenueWithDistance) => {
    setSelectedVenue(venue);
  };

  const handleOracleClick = (venue: VenueWithDistance) => {
    // Oracle functionality will be handled by the OracleButton component
    // This is just a placeholder for the interface
    console.log('Oracle clicked for venue:', venue.name);
  };

  const handleCloseModal = () => {
    setSelectedVenue(null);
  };

  // Loading state while getting location
  if (loading) {
    return (
      <div className="min-h-screen bg-parchment">
        <Header />
        <main className="pt-14 sm:pt-16 flex flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)]">
          <ForgingLoader />
          <p className="mt-4 text-forged-iron font-cinzel text-base sm:text-lg px-4 text-center">
            {t('location.searching')}
          </p>
        </main>
      </div>
    );
  }

  // Error state for location issues
  if (error || permissionDenied) {
    return (
      <div className="min-h-screen bg-parchment">
        <Header />
        <main className="pt-14 sm:pt-16 flex flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)] p-4 sm:p-8">
          <div className="text-center max-w-md w-full">
            <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
              <span className="text-xl sm:text-2xl">⚠️</span>
            </div>
            <h2 className="font-cinzel text-lg sm:text-xl font-semibold text-forged-iron mb-4">
              Location Access Required
            </h2>
            <p className="text-gray-600 mb-6 text-sm sm:text-base">
              {permissionDenied 
                ? t('location.denied')
                : error || 'Unable to determine your location. Please check your browser settings and try again.'
              }
            </p>
            <button
              onClick={() => window.location.reload()}
              className="w-full sm:w-auto px-6 py-3 bg-ring-gold text-forged-iron font-cinzel font-medium rounded-lg hover:bg-ring-gold/90 transition-colors text-sm sm:text-base"
            >
              Try Again
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-parchment">
      <Header />
      
      <main className="pt-14 sm:pt-16">
        {/* View Toggle */}
        <div className="px-2 sm:px-4">
          <ViewToggle 
            currentView={currentView} 
            onViewChange={setCurrentView} 
          />
        </div>

        {/* Main Content Area */}
        <div className="px-2 sm:px-4 lg:px-8 pb-4 sm:pb-8">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {currentView === 'map' ? (
              <MapView
                className="h-[calc(100vh-10rem)] sm:h-[calc(100vh-12rem)]"
              />
            ) : (
              <div className="max-w-4xl mx-auto">
                <ListView
                  onVenueSelect={handleVenueSelect}
                  onOracleClick={handleOracleClick}
                  className="h-[calc(100vh-10rem)] sm:h-[calc(100vh-12rem)]"
                />
              </div>
            )}
          </motion.div>
        </div>
      </main>

      {/* Venue Modal */}
      {selectedVenue && (
        <VenueModal
          venue={selectedVenue}
          onClose={handleCloseModal}
          onOracleConsult={handleOracleClick}
        />
      )}
    </div>
  );
}
