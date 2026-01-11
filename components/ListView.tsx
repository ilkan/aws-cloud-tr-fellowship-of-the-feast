'use client';

import { motion } from 'framer-motion';
import { useVenues } from '@/contexts/VenueContext';
import { useI18n } from '@/contexts/I18nContext';
import { VenueWithDistance } from '@/lib/types';
import VenueCard from './VenueCard';
import SortControls from './SortControls';
import ForgingLoader from './ForgingLoader';

interface ListViewProps {
  onVenueSelect: (venue: VenueWithDistance) => void;
  onOracleClick: (venue: VenueWithDistance) => void;
  className?: string;
}

export default function ListView({ 
  onVenueSelect, 
  onOracleClick, 
  className = '' 
}: ListViewProps) {
  const { venues, loading } = useVenues();
  const { t } = useI18n();

  if (loading) {
    return (
      <div className={`flex flex-col items-center justify-center min-h-96 ${className}`}>
        <ForgingLoader />
        <p className="mt-4 text-gray-600 font-cinzel">
          {t('loading')}
        </p>
      </div>
    );
  }

  if (venues.length === 0) {
    return (
      <div className={`flex flex-col items-center justify-center min-h-96 ${className}`}>
        <div className="text-center p-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
            <span className="text-2xl">🏰</span>
          </div>
          <h3 className="font-cinzel text-lg font-semibold text-forged-iron mb-2">
            No Establishments Found
          </h3>
          <p className="text-gray-600">
            No venues discovered in your current location.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col h-full ${className}`}>
      <div className="flex-shrink-0 mb-4">
        <SortControls />
      </div>

      <div className="flex-1 overflow-y-auto">
        <motion.div 
          className="space-y-4 pb-4"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
        >
          {venues.map((venue) => (
            <VenueCard
              key={venue.id}
              venue={venue}
              onClick={onVenueSelect}
              onOracleClick={onOracleClick}
            />
          ))}
        </motion.div>
      </div>

      <div className="flex-shrink-0 mt-4 pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-600 text-center">
          {venues.length} establishments found
        </p>
      </div>
    </div>
  );
}
