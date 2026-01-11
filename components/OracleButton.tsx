'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { VenueWithDistance, OracleRequest, Prophecy } from '@/lib/types';
import { useI18n } from '@/contexts/I18nContext';
import { useOracle } from '@/hooks/useOracle';
import ForgingLoader from './ForgingLoader';
import { Eye } from 'lucide-react';

interface OracleButtonProps {
  venue: VenueWithDistance;
  onProphecyReceived: (prophecy: Prophecy | null) => void;
  className?: string;
}

export default function OracleButton({ 
  venue, 
  onProphecyReceived, 
  className = '' 
}: OracleButtonProps) {
  const { t } = useI18n();
  const { loading, prophecy, error, consultOracle } = useOracle();

  const handleConsultOracle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Create Oracle request with venue reviews
    const oracleRequest: OracleRequest = {
      reviews: venue.reviews,
      venueId: venue.id,
    };

    try {
      await consultOracle(oracleRequest);
      // The prophecy will be available through the useOracle hook
      // Notify parent when consultation is complete
      if (prophecy) {
        onProphecyReceived(prophecy);
      }
    } catch (error) {
      console.error('Failed to consult Oracle:', error);
    }
  };

  // Notify parent when prophecy is received
  React.useEffect(() => {
    if (prophecy && !loading && !error) {
      onProphecyReceived(prophecy);
    }
  }, [prophecy, loading, error, onProphecyReceived]);

  if (loading) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <ForgingLoader className="scale-50" />
      </div>
    );
  }

  return (
    <motion.button
      onClick={handleConsultOracle}
      className={`
        relative overflow-hidden
        bg-gradient-to-r from-ring-gold to-yellow-600
        hover:from-yellow-600 hover:to-ring-gold
        text-forged-iron font-cinzel font-medium
        px-3 py-2 rounded-lg
        border border-ring-gold
        shadow-lg hover:shadow-xl
        transition-all duration-300
        flex items-center gap-2
        min-h-[2.5rem]
        ${className}
      `}
      whileHover={{ 
        scale: 1.05,
        boxShadow: '0 8px 25px rgba(212, 175, 55, 0.4)',
      }}
      whileTap={{ scale: 0.95 }}
      disabled={loading}
      aria-label={t('oracle.consult')}
    >
      {/* Background glow effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-ring-gold/20 to-yellow-600/20 rounded-lg"
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      {/* Button content */}
      <div className="relative z-10 flex items-center gap-2">
        <Eye className="w-4 h-4" />
        <span className="text-sm whitespace-nowrap">
          {t('oracle.consult')}
        </span>
      </div>
      
      {/* Shimmer effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </motion.button>
  );
}