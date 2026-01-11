export const translations = {
  en: {
    // App title and branding
    'app.title': 'Fellowship of the Feast',
    'app.subtitle': 'Discover Middle Earth\'s finest establishments',
    
    // View labels
    'view.map': 'The Map',
    'view.list': 'The Scroll',
    'view.toggle': 'Toggle View',
    
    // Sort options
    'sort.wisdom': 'Wisdom',
    'sort.distance': 'Distance',
    'sort.glory': 'Glory',
    'sort.label': 'Sort by',
    
    // Oracle messages
    'oracle.consult': 'Consult the Oracle',
    'oracle.forging': 'Forging...',
    'oracle.prophecy': 'The Prophecy',
    'oracle.vibe': 'The Vibe',
    'oracle.feast': 'The Feast',
    'oracle.warning': 'The Warning',
    'oracle.error': 'The Oracle is silent. Try again.',
    'oracle.loading': 'The Oracle contemplates...',
    'oracle.retry': 'Seek the Oracle Again',
    
    // Location messages
    'location.denied': 'Location access denied. Enter manually.',
    'location.searching': 'Seeking your location...',
    'location.error': 'Unable to find your location',
    'location.manual': 'Enter Location Manually',
    'location.permission': 'Grant Location Access',
    
    // Venue information
    'venue.distance': '{distance} km away',
    'venue.reviews': '{count} reviews',
    'venue.rating': 'Rating: {rating} rings',
    'venue.type.restaurant': 'Restaurant',
    'venue.type.bar': 'Tavern',
    'venue.type.cafe': 'Coffee House',
    'venue.details': 'View Details',
    'venue.close': 'Close',
    'venue.directions': 'Directions',
    
    // Language toggle
    'language.english': 'English',
    'language.turkish': 'Türkçe',
    'language.switch': 'Switch Language',
    
    // General UI
    'loading': 'Loading...',
    'error': 'An error occurred',
    'retry': 'Try Again',
    'close': 'Close',
    'back': 'Back',
    'next': 'Next',
    'search': 'Search',
    'filter': 'Filter',
    'clear': 'Clear',
    
    // Navigation
    'nav.home': 'Home',
    'nav.map': 'Map',
    'nav.list': 'List',
    'nav.settings': 'Settings',
    
    // Accessibility
    'a11y.menu': 'Main menu',
    'a11y.close': 'Close dialog',
    'a11y.loading': 'Content is loading',
    'a11y.map': 'Interactive map showing venue locations',
    'a11y.venue.card': 'Venue card for {name}',
    'a11y.rating': '{rating} out of 5 rings',
  },
  tr: {
    // App title and branding
    'app.title': 'Ziyafet Kardeşliği',
    'app.subtitle': 'Orta Dünya\'nın en iyi mekanlarını keşfedin',
    
    // View labels
    'view.map': 'Harita',
    'view.list': 'Liste',
    'view.toggle': 'Görünümü Değiştir',
    
    // Sort options
    'sort.wisdom': 'Bilgelik',
    'sort.distance': 'Mesafe',
    'sort.glory': 'Şöhret',
    'sort.label': 'Sırala',
    
    // Oracle messages
    'oracle.consult': 'Kahine Danış',
    'oracle.forging': 'Dövülüyor...',
    'oracle.prophecy': 'Kehanet',
    'oracle.vibe': 'Atmosfer',
    'oracle.feast': 'Ziyafet',
    'oracle.warning': 'Uyarı',
    'oracle.error': 'Kahin sessiz. Tekrar dene.',
    'oracle.loading': 'Kahin düşünüyor...',
    'oracle.retry': 'Kahine Tekrar Danış',
    
    // Location messages
    'location.denied': 'Konum erişimi reddedildi. Manuel girin.',
    'location.searching': 'Konumunuz aranıyor...',
    'location.error': 'Konumunuz bulunamadı',
    'location.manual': 'Konumu Manuel Gir',
    'location.permission': 'Konum Erişimi Ver',
    
    // Venue information
    'venue.distance': '{distance} km uzakta',
    'venue.reviews': '{count} yorum',
    'venue.rating': 'Değerlendirme: {rating} yüzük',
    'venue.type.restaurant': 'Restoran',
    'venue.type.bar': 'Meyhane',
    'venue.type.cafe': 'Kahvehane',
    'venue.details': 'Detayları Gör',
    'venue.close': 'Kapat',
    'venue.directions': 'Yol Tarifi',
    
    // Language toggle
    'language.english': 'English',
    'language.turkish': 'Türkçe',
    'language.switch': 'Dil Değiştir',
    
    // General UI
    'loading': 'Yükleniyor...',
    'error': 'Bir hata oluştu',
    'retry': 'Tekrar Dene',
    'close': 'Kapat',
    'back': 'Geri',
    'next': 'İleri',
    'search': 'Ara',
    'filter': 'Filtrele',
    'clear': 'Temizle',
    
    // Navigation
    'nav.home': 'Ana Sayfa',
    'nav.map': 'Harita',
    'nav.list': 'Liste',
    'nav.settings': 'Ayarlar',
    
    // Accessibility
    'a11y.menu': 'Ana menü',
    'a11y.close': 'Diyalogu kapat',
    'a11y.loading': 'İçerik yükleniyor',
    'a11y.map': 'Mekan konumlarını gösteren etkileşimli harita',
    'a11y.venue.card': '{name} için mekan kartı',
    'a11y.rating': '5 yüzükten {rating}',
  }
};

export type TranslationKey = keyof typeof translations.en;
export type Locale = 'en' | 'tr';