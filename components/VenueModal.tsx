'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Coffee, Utensils, Wine, Star, Navigation } from 'lucide-react';
import { VenueWithDistance, Prophecy } from '@/lib/types';
import { formatDistance } from '@/lib/utils';
import RingRating from './RingRating';
import ProphecyDisplay from './ProphecyDisplay';
import OracleButton from './OracleButton';
import { useOracle } from '@/hooks/useOracle';

interface VenueModalProps {
  venue: VenueWithDistance | null;
  onClose: () => void;
  onOracleConsult?: (venue: VenueWithDistance) => void;
  className?: string;
}

const categoryIcons = {
  restaurant: Utensils,
  bar: Wine,
  cafe: Coffee,
};

const categoryLabels = {
  restaurant: 'Restaurant',
  bar: 'Tavern',
  cafe: 'Coffee House',
};

export default function VenueModal({ 
  venue, 
  onClose, 
  onOracleConsult,
  className = '' 
}: VenueModalProps) {
  const { prophecy, error, loading } = useOracle();
  const [currentVenueProphecy, setCurrentVenueProphecy] = useState<Prophecy | null>(null);
  const [currentVenueError, setCurrentVenueError] = useState<string | null>(null);
  const [isOracleLoading, setIsOracleLoading] = useState(false);

  // Reset prophecy when venue changes
  useEffect(() => {
    if (venue) {
      setCurrentVenueProphecy(null);
      setCurrentVenueError(null);
      setIsOracleLoading(false);
    }
  }, [venue?.id]);

  // Update local state when Oracle hook state changes
  useEffect(() => {
    if (prophecy) {
      setCurrentVenueProphecy(prophecy);
      setCurrentVenueError(null);
      setIsOracleLoading(false);
    } else if (error) {
      setCurrentVenueError(error);
      setCurrentVenueProphecy(null);
      setIsOracleLoading(false);
    } else if (loading) {
      setIsOracleLoading(true);
      setCurrentVenueError(null);
    }
  }, [prophecy, error, loading]);

  if (!venue) return null;

  const CategoryIcon = categoryIcons[venue.type];

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleProphecyReceived = (receivedProphecy: Prophecy | null) => {
    if (receivedProphecy) {
      setCurrentVenueProphecy(receivedProphecy);
      setCurrentVenueError(null);
    }
    if (onOracleConsult) {
      onOracleConsult(venue);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center p-4"
        style={{ zIndex: 9999 }}
        onClick={handleBackdropClick}
      >
        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className={`
            bg-parchment rounded-t-2xl sm:rounded-2xl w-full max-w-2xl max-h-[95vh] sm:max-h-[90vh] 
            overflow-hidden shadow-2xl border border-ring-gold/30
            ${className}
          `}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
              <CategoryIcon className="w-5 h-5 sm:w-6 sm:h-6 text-forest-green flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <h2 className="font-cinzel font-bold text-lg sm:text-2xl text-forged-iron truncate">
                  {venue.name}
                </h2>
                {venue.originalName && (
                  <p className="text-xs sm:text-sm text-gray-500 truncate">
                    {venue.originalName}
                  </p>
                )}
                <p className="text-xs sm:text-sm text-gray-600">
                  {categoryLabels[venue.type]}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0 ml-2"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
            </button>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-[calc(95vh-80px)] sm:max-h-[calc(90vh-80px)]">
            <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
              {/* Basic Info */}
              <div className="space-y-3 sm:space-y-4">
                {/* Rating and Distance */}
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <RingRating rating={venue.rating} className="scale-100 sm:scale-110" />
                    <span className="text-base sm:text-lg font-semibold text-forged-iron">
                      {venue.rating.toFixed(1)}
                    </span>
                    <span className="text-sm sm:text-base text-gray-600">
                      ({venue.userRatingsTotal} reviews)
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="font-medium text-sm sm:text-base">{formatDistance(venue.distance)}</span>
                  </div>
                </div>

                {/* Address */}
                <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-cinzel font-semibold text-forest-green text-sm sm:text-base">
                      Location
                    </h3>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.originalName || venue.name + ' ' + venue.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 px-3 py-1.5 text-xs sm:text-sm bg-forest-green text-parchment rounded-md hover:bg-opacity-80 transition-colors"
                    >
                      <Navigation className="w-4 h-4" />
                      <span>Google Maps</span>
                    </a>
                  </div>
                  <p className="text-forged-iron text-sm sm:text-base">{venue.address}</p>
                </div>

                {/* Oracle Section */}
                <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                  <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                    <h3 className="font-cinzel font-semibold text-forest-green text-sm sm:text-base">
                      Oracle's Wisdom
                    </h3>
                    <OracleButton
                      venue={venue}
                      onProphecyReceived={handleProphecyReceived}
                    />
                  </div>
                  
                  {isOracleLoading && (
                    <div className="text-center py-4">
                      <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-ring-gold"></div>
                      <p className="text-gray-600 italic mt-2 text-sm">
                        The Oracle is consulting the ancient texts...
                      </p>
                    </div>
                  )}
                  
                  {currentVenueError && !isOracleLoading && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
                      <p className="text-red-700 text-sm font-medium">
                        {currentVenueError}
                      </p>
                    </div>
                  )}
                  
                  {currentVenueProphecy && !isOracleLoading && !currentVenueError && (
                    <ProphecyDisplay prophecy={currentVenueProphecy} />
                  )}
                  
                  {!currentVenueProphecy && !isOracleLoading && !currentVenueError && (
                    <p className="text-gray-600 italic text-center py-4 text-sm sm:text-base">
                      Consult the Oracle to reveal the prophecy about this establishment...
                    </p>
                  )}
                </div>

                {/* Recent Reviews Preview */}
                {venue.reviews && venue.reviews.length > 0 && (
                  <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                    <h3 className="font-cinzel font-semibold text-forest-green mb-3 text-sm sm:text-base">
                      Recent Reviews
                    </h3>
                    <div className="space-y-3">
                      {venue.reviews.slice(0, 3).map((review) => (
                        <div key={review.id} className="border-l-2 border-ring-gold pl-3">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <span className="font-medium text-xs sm:text-sm text-forged-iron">
                              {review.authorName}
                            </span>
                            <div className="flex items-center gap-1">
                              {Array.from({ length: review.rating }, (_, i) => (
                                <Star key={i} className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-ring-gold text-ring-gold" />
                              ))}
                            </div>
                          </div>
                          <p className="text-xs sm:text-sm text-gray-700 line-clamp-2">
                            {review.text}
                          </p>
                        </div>
                      ))}
                      {venue.reviews.length > 3 && (
                        <p className="text-xs sm:text-sm text-gray-500 text-center">
                          And {venue.reviews.length - 3} more reviews...
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}