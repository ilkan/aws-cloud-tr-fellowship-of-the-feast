'use client';

import { motion } from 'framer-motion';
import { Map, List, Circle } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { ViewMode } from '@/lib/types';

interface ViewToggleProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
}

export default function ViewToggle({ currentView, onViewChange }: ViewToggleProps) {
  const { t } = useI18n();

  return (
    <div className="flex items-center justify-center p-2 sm:p-4">
      <div className="relative bg-parchment border-2 border-ring-gold rounded-full p-1 sm:p-2 shadow-lg">
        {/* Background ring indicator */}
        <motion.div
          className="absolute top-1 bottom-1 sm:top-2 sm:bottom-2 bg-ring-gold rounded-full"
          initial={false}
          animate={{
            left: currentView === 'map' ? '4px' : '50%',
            right: currentView === 'map' ? '50%' : '4px',
          }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30,
          }}
        />

        <div className="relative flex items-center">
          {/* Map View Button */}
          <button
            onClick={() => onViewChange('map')}
            className={`relative z-10 flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1 sm:py-2 rounded-full transition-colors ${
              currentView === 'map'
                ? 'text-forged-iron'
                : 'text-forged-iron/70 hover:text-forged-iron'
            }`}
            aria-pressed={currentView === 'map'}
          >
            <Circle className="w-3 h-3 sm:w-4 sm:h-4" />
            <Map className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-xs sm:text-sm font-medium font-cinzel hidden xs:inline">
              {t('view.map')}
            </span>
          </button>

          {/* List View Button */}
          <button
            onClick={() => onViewChange('list')}
            className={`relative z-10 flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1 sm:py-2 rounded-full transition-colors ${
              currentView === 'list'
                ? 'text-forged-iron'
                : 'text-forged-iron/70 hover:text-forged-iron'
            }`}
            aria-pressed={currentView === 'list'}
          >
            <Circle className="w-3 h-3 sm:w-4 sm:h-4" />
            <List className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-xs sm:text-sm font-medium font-cinzel hidden xs:inline">
              {t('view.list')}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}