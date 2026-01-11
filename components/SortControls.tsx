'use client';

import { motion } from 'framer-motion';
import { SortOption } from '@/lib/types';
import { useI18n } from '@/contexts/I18nContext';
import { useVenues } from '@/contexts/VenueContext';
import { Crown, MapPin, Star } from 'lucide-react';

interface SortControlsProps {
  className?: string;
}

export default function SortControls({ className = '' }: SortControlsProps) {
  const { t } = useI18n();
  const { sortOption, setSortOption } = useVenues();

  const sortOptions: Array<{
    key: SortOption;
    label: string;
    icon: React.ReactNode;
    description: string;
  }> = [
    {
      key: 'wisdom',
      label: t('sort.wisdom'),
      icon: <Crown className="w-4 h-4" />,
      description: 'Sort by relevance and overall quality'
    },
    {
      key: 'distance',
      label: t('sort.distance'),
      icon: <MapPin className="w-4 h-4" />,
      description: 'Sort by proximity to your location'
    },
    {
      key: 'glory',
      label: t('sort.glory'),
      icon: <Star className="w-4 h-4" />,
      description: 'Sort by highest ratings'
    }
  ];

  const handleSortChange = (option: SortOption) => {
    setSortOption(option);
  };

  return (
    <div className={`bg-parchment border border-gray-300 rounded-lg p-3 sm:p-4 ${className}`}>
      <h3 className="font-cinzel text-xs sm:text-sm font-semibold text-forged-iron mb-2 sm:mb-3">
        {t('sort.label')}
      </h3>
      
      <div className="flex gap-1 sm:gap-2">
        {sortOptions.map((option) => (
          <motion.button
            key={option.key}
            onClick={() => handleSortChange(option.key)}
            className={`
              flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 rounded-md text-xs sm:text-sm font-medium
              transition-all duration-200 border min-h-[2.5rem] flex-1 sm:flex-none justify-center
              ${
                sortOption === option.key
                  ? 'bg-ring-gold text-forged-iron border-ring-gold shadow-md'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-ring-gold hover:text-ring-gold'
              }
            `}
            title={option.description}
            aria-pressed={sortOption === option.key}
            aria-label={`${t('sort.label')}: ${option.label}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={sortOption === option.key ? { scale: [1, 1.05, 1] } : {}}
            transition={{ duration: 0.2 }}
          >
            {option.icon}
            <span className="hidden xs:inline sm:inline">{option.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}