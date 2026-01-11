'use client';

import { useI18n } from '@/contexts/I18nContext';
import LanguageToggle from './LanguageToggle';

export default function Header() {
  const { t } = useI18n();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-parchment border-b-2 border-ring-gold shadow-lg">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* App Title */}
          <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-cinzel font-bold text-forged-iron truncate pr-4">
            {t('app.title')}
          </h1>

          {/* Language Toggle */}
          <div className="flex-shrink-0">
            <LanguageToggle />
          </div>
        </div>
      </div>
    </header>
  );
}