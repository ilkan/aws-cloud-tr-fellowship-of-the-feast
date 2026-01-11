'use client';

import { motion } from 'framer-motion';
import { Scroll, Sparkles, AlertTriangle } from 'lucide-react';
import { Prophecy } from '@/lib/types';

interface ProphecyDisplayProps {
  prophecy: Prophecy;
  className?: string;
}

export default function ProphecyDisplay({ prophecy, className = '' }: ProphecyDisplayProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`
        relative bg-parchment border-2 border-ring-gold rounded-lg p-6
        shadow-lg overflow-hidden
        ${className}
      `}
    >
      {/* Glowing border animation */}
      <div className="absolute inset-0 rounded-lg">
        <div className="absolute inset-0 rounded-lg border-2 border-ring-gold animate-pulse opacity-50" />
        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-ring-gold/20 to-transparent animate-pulse" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <Scroll className="w-6 h-6 text-ring-gold" />
          <h3 className="font-cinzel font-bold text-xl text-forged-iron">
            The Prophecy
          </h3>
          <Sparkles className="w-5 h-5 text-ring-gold animate-pulse" />
        </div>

        {/* Vibe Section */}
        <div className="mb-4">
          <h4 className="font-cinzel font-semibold text-forest-green mb-2 flex items-center gap-2">
            <span className="w-2 h-2 bg-ring-gold rounded-full"></span>
            The Vibe
          </h4>
          <p className="text-forged-iron leading-relaxed italic">
            "{prophecy.vibe}"
          </p>
        </div>

        {/* Feast Section */}
        <div className="mb-4">
          <h4 className="font-cinzel font-semibold text-forest-green mb-2 flex items-center gap-2">
            <span className="w-2 h-2 bg-ring-gold rounded-full"></span>
            The Feast
          </h4>
          <ul className="space-y-1">
            {prophecy.feast.map((dish, index) => (
              <li key={index} className="text-forged-iron flex items-center gap-2">
                <span className="w-1 h-1 bg-ring-gold rounded-full"></span>
                <span className="font-medium">{dish}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Warning Section (if exists) */}
        {prophecy.warning && (
          <div className="border-t border-gray-300 pt-4">
            <h4 className="font-cinzel font-semibold text-red-700 mb-2 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              The Warning
            </h4>
            <p className="text-red-800 leading-relaxed">
              {prophecy.warning}
            </p>
          </div>
        )}
      </div>

      {/* Decorative elements */}
      <div className="absolute top-2 right-2 w-8 h-8 border border-ring-gold/30 rounded-full animate-spin-slow" />
      <div className="absolute bottom-2 left-2 w-6 h-6 border border-ring-gold/30 rounded-full animate-pulse" />
    </motion.div>
  );
}