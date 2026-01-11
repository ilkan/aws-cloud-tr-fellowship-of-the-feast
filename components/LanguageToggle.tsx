'use client';

import { useI18n } from '@/contexts/I18nContext';
import { Locale } from '@/lib/translations';

export default function LanguageToggle() {
  const { locale, setLocale } = useI18n();

  const handleLocaleChange = (newLocale: Locale) => {
    setLocale(newLocale);
  };

  return (
    <div className="flex items-center bg-parchment border border-ring-gold rounded-lg p-1">
      <button
        onClick={() => handleLocaleChange('en')}
        className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
          locale === 'en'
            ? 'bg-ring-gold text-forged-iron shadow-sm'
            : 'text-forged-iron hover:bg-ring-gold/20'
        }`}
        aria-pressed={locale === 'en'}
      >
        EN
      </button>
      <button
        onClick={() => handleLocaleChange('tr')}
        className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
          locale === 'tr'
            ? 'bg-ring-gold text-forged-iron shadow-sm'
            : 'text-forged-iron hover:bg-ring-gold/20'
        }`}
        aria-pressed={locale === 'tr'}
      >
        TR
      </button>
    </div>
  );
}