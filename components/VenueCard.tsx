'use client';

import { motion } from 'framer-motion';
import { VenueWithDistance } from '@/lib/types';
import { useI18n } from '@/contexts/I18nContext';
import { formatDistance } from '@/lib/utils';
import RingRating from './RingRating';
import OracleButton from './OracleButton';
import { MapPin, Utensils, Coffee, Wine, Navigation } from 'lucide-react';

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

interface VenueCardProps {
  venue: VenueWithDistance;
  onClick: (venue: VenueWithDistance) => void;
  onOracleClick: (venue: VenueWithDistance) => void;
  className?: string;
}

export default function VenueCard({ 
  venue, 
  onClick, 
  onOracleClick, 
  className = '' 
}: VenueCardProps) {
  const { t } = useI18n();

  const CategoryIcon = categoryIcons[venue.type] || Utensils;

  const handleCardClick = () => {
    onClick(venue);
  };

  return (
    <motion.div
      className={`bg-parchment border border-gray-300 rounded-lg p-3 sm:p-4 cursor-pointer transition-all duration-200 ${className}`}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick();
        }
      }}
      aria-label={t('a11y.venue.card', { name: venue.name })}
      whileHover={{ 
        scale: 1.02,
        borderColor: '#D4AF37',
        boxShadow: '0 10px 25px rgba(212, 175, 55, 0.2)',
      }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          <CategoryIcon className="w-5 h-5 text-forest-green" />
          <div className="min-w-0 flex-1">
            <h3 className="font-cinzel text-base sm:text-lg font-semibold text-forged-iron truncate">
              {venue.name}
            </h3>
            {venue.originalName && (
              <p className="text-xs text-gray-500 truncate">
                {venue.originalName}
              </p>
            )}
            <p className="text-xs sm:text-sm text-gray-600">
              {categoryLabels[venue.type]}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <RingRating rating={venue.rating} />
          <span className="text-xs sm:text-sm text-gray-600">
            ({t('venue.reviews', { count: venue.userRatingsTotal })})
          </span>
        </div>
        <div className="flex items-center gap-1 text-xs sm:text-sm text-gray-600">
          <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
          <span>{formatDistance(venue.distance)}</span>
        </div>
      </div>

      <p className="text-xs sm:text-sm text-gray-600 mb-3 line-clamp-2">
        {venue.address}
      </p>

      <div className="flex justify-end gap-2" onClick={(e) => e.stopPropagation()}>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.originalName || venue.name + ' ' + venue.address)}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-1 px-3 py-1 min-h-[2rem] sm:min-h-[2.5rem] text-xs bg-forest-green text-parchment rounded-md hover:bg-opacity-80 transition-colors"
          aria-label={t('venue.directions')}
        >
          <Navigation className="w-4 h-4" />
          <span>{t('venue.directions')}</span>
        </a>
        <OracleButton
          venue={venue}
          onProphecyReceived={() => onOracleClick(venue)}
          className="text-xs px-2 py-1 min-h-[2rem] sm:min-h-[2.5rem]"
        />
      </div>
    </motion.div>
  );
}
