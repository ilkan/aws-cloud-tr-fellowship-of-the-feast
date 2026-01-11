'use client';

import { motion } from 'framer-motion';
import { Circle } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface ForgingLoaderProps {
  className?: string;
}

export default function ForgingLoader({ className = '' }: ForgingLoaderProps) {
  const { t } = useI18n();

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* Animated Ring */}
      <motion.div
        className="relative"
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Circle 
            className="w-12 h-12 text-ring-gold drop-shadow-lg"
            style={{
              filter: 'drop-shadow(0 0 8px #D4AF37) drop-shadow(0 0 16px #D4AF37)',
            }}
          />
        </motion.div>
        
        {/* Inner glow effect */}
        <motion.div
          className="absolute inset-0 rounded-full bg-ring-gold/20"
          animate={{
            scale: [0.8, 1.4, 0.8],
            opacity: [0.3, 0.1, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>

      {/* Forging Text */}
      <motion.p
        className="mt-4 text-lg font-cinzel font-medium text-forged-iron"
        animate={{
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {t('oracle.forging')}
      </motion.p>
    </div>
  );
}