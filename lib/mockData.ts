import { Venue, Review } from './types';

// Mock reviews with mixed languages (English and Turkish)
const mockReviews: { [venueId: string]: Review[] } = {
  'prancing-pony': [
    {
      id: 'pp-r1',
      authorName: 'Strider',
      rating: 5,
      text: 'Best ale in Bree. The lamb stew is legendary and the atmosphere is perfect for weary travelers.',
      date: '2024-01-15',
      language: 'en'
    },
    {
      id: 'pp-r2',
      authorName: 'Barliman Butterbur',
      rating: 4,
      text: 'Harika bir yer! Yemekler lezzetli ve personel çok misafirperver. Kesinlikle tavsiye ederim.',
      date: '2024-01-10',
      language: 'tr'
    },
    {
      id: 'pp-r3',
      authorName: 'Frodo Baggins',
      rating: 5,
      text: 'Cozy rooms and excellent service. The beef and barley soup warmed us after a long journey.',
      date: '2024-01-08',
      language: 'en'
    },
    {
      id: 'pp-r4',
      authorName: 'Gandalf the Grey',
      rating: 4,
      text: 'A reliable establishment with good food and better company. The pipe-weed selection is adequate.',
      date: '2024-01-05',
      language: 'en'
    },
    {
      id: 'pp-r5',
      authorName: 'Merry Brandybuck',
      rating: 5,
      text: 'Müthiş bir deneyim! Özellikle kuzu güveç ve ev yapımı ekmek harika. Tekrar geleceğim.',
      date: '2024-01-03',
      language: 'tr'
    },
    {
      id: 'pp-r6',
      authorName: 'Pippin Took',
      rating: 4,
      text: 'Great portions and friendly staff. The mushroom pie could use more seasoning though.',
      date: '2024-01-01',
      language: 'en'
    }
  ],
  'green-dragon': [
    {
      id: 'gd-r1',
      authorName: 'Sam Gamgee',
      rating: 5,
      text: 'Best pub in the Shire! The ale flows freely and the company is always merry.',
      date: '2024-01-12',
      language: 'en'
    },
    {
      id: 'gd-r2',
      authorName: 'Ted Sandyman',
      rating: 3,
      text: 'Biraz gürültülü ama atmosfer güzel. Bira kalitesi ortalama, yemekler daha iyi olabilir.',
      date: '2024-01-09',
      language: 'tr'
    },
    {
      id: 'gd-r3',
      authorName: 'Rosie Cotton',
      rating: 4,
      text: 'Lovely evening atmosphere. The fish and chips are excellent, though service can be slow.',
      date: '2024-01-07',
      language: 'en'
    },
    {
      id: 'gd-r4',
      authorName: 'Gaffer Gamgee',
      rating: 5,
      text: 'Been coming here for years. Nothing beats their Sunday roast and pint of bitter.',
      date: '2024-01-04',
      language: 'en'
    },
    {
      id: 'gd-r5',
      authorName: 'Lobelia Sackville-Baggins',
      rating: 2,
      text: 'Çok gürültülü ve düzensiz. Temizlik standartları daha iyi olabilir. Yemekler sıradan.',
      date: '2024-01-02',
      language: 'tr'
    }
  ],
  'eagles-eyrie': [
    {
      id: 'ee-r1',
      authorName: 'Gwaihir',
      rating: 5,
      text: 'Spectacular views and exceptional coffee. The mountain air makes everything taste better.',
      date: '2024-01-14',
      language: 'en'
    },
    {
      id: 'ee-r2',
      authorName: 'Legolas',
      rating: 4,
      text: 'Mükemmel manzara ve kaliteli kahve. Özellikle gün doğumu saatlerinde büyüleyici.',
      date: '2024-01-11',
      language: 'tr'
    },
    {
      id: 'ee-r3',
      authorName: 'Aragorn',
      rating: 4,
      text: 'Perfect spot for a morning coffee. The pastries are fresh and the service is quick.',
      date: '2024-01-06',
      language: 'en'
    },
    {
      id: 'ee-r4',
      authorName: 'Gimli',
      rating: 3,
      text: 'Good coffee but overpriced. The seating could be more comfortable for longer stays.',
      date: '2024-01-03',
      language: 'en'
    },
    {
      id: 'ee-r5',
      authorName: 'Boromir',
      rating: 5,
      text: 'Harika bir yer! Kahve kalitesi mükemmel ve personel çok nazik. Kesinlikle tavsiye ederim.',
      date: '2023-12-30',
      language: 'tr'
    }
  ],
  'rivendell-retreat': [
    {
      id: 'rr-r1',
      authorName: 'Elrond',
      rating: 5,
      text: 'Exquisite elvish cuisine with the finest ingredients. A truly transcendent dining experience.',
      date: '2024-01-13',
      language: 'en'
    },
    {
      id: 'rr-r2',
      authorName: 'Arwen',
      rating: 5,
      text: 'Muhteşem bir restoran! Yemekler sanat eseri gibi, lezzet de görsellik kadar etkileyici.',
      date: '2024-01-10',
      language: 'tr'
    },
    {
      id: 'rr-r3',
      authorName: 'Bilbo Baggins',
      rating: 4,
      text: 'Elegant presentation and delicate flavors. The lembas bread appetizer is divine.',
      date: '2024-01-08',
      language: 'en'
    },
    {
      id: 'rr-r4',
      authorName: 'Glorfindel',
      rating: 5,
      text: 'The ambiance is peaceful and the food is prepared with ancient elvish techniques.',
      date: '2024-01-05',
      language: 'en'
    },
    {
      id: 'rr-r5',
      authorName: 'Celeborn',
      rating: 4,
      text: 'Fiyatlar biraz yüksek ama kalite buna değer. Özellikle balık yemekleri mükemmel.',
      date: '2024-01-02',
      language: 'tr'
    },
    {
      id: 'rr-r6',
      authorName: 'Galadriel',
      rating: 5,
      text: 'A place where time stands still. Every dish tells a story of ancient wisdom.',
      date: '2023-12-28',
      language: 'en'
    }
  ],
  'rohan-riders-tavern': [
    {
      id: 'rrt-r1',
      authorName: 'Éomer',
      rating: 4,
      text: 'Hearty meals fit for riders! The roasted meat and ale hit the spot after a long ride.',
      date: '2024-01-12',
      language: 'en'
    },
    {
      id: 'rrt-r2',
      authorName: 'Éowyn',
      rating: 4,
      text: 'Güçlü tatlar ve doyurucu porsiyonlar. Özellikle et yemekleri çok başarılı.',
      date: '2024-01-09',
      language: 'tr'
    },
    {
      id: 'rrt-r3',
      authorName: 'Théoden',
      rating: 5,
      text: 'Traditional Rohirrim fare at its finest. The mead selection is particularly impressive.',
      date: '2024-01-07',
      language: 'en'
    },
    {
      id: 'rrt-r4',
      authorName: 'Háma',
      rating: 3,
      text: 'Good food but can get quite noisy during peak hours. Service is friendly though.',
      date: '2024-01-04',
      language: 'en'
    },
    {
      id: 'rrt-r5',
      authorName: 'Gamling',
      rating: 4,
      text: 'Atmosfer harika, yemekler lezzetli. Biraz daha çeşitlilik olabilir menüde.',
      date: '2024-01-01',
      language: 'tr'
    }
  ],
  'minas-tirith-cafe': [
    {
      id: 'mtc-r1',
      authorName: 'Denethor',
      rating: 3,
      text: 'Adequate coffee and pastries. The view of the city is the main attraction here.',
      date: '2024-01-11',
      language: 'en'
    },
    {
      id: 'mtc-r2',
      authorName: 'Faramir',
      rating: 4,
      text: 'Güzel bir kahve dükkanı. Özellikle sabah saatlerinde çok huzurlu bir atmosfer.',
      date: '2024-01-08',
      language: 'tr'
    },
    {
      id: 'mtc-r3',
      authorName: 'Beregond',
      rating: 4,
      text: 'Great spot for a quick coffee break. The pastries are fresh and reasonably priced.',
      date: '2024-01-06',
      language: 'en'
    },
    {
      id: 'mtc-r4',
      authorName: 'Pippin Took',
      rating: 5,
      text: 'Love the second breakfast menu! Perfect for hobbits and humans alike.',
      date: '2024-01-03',
      language: 'en'
    },
    {
      id: 'mtc-r5',
      authorName: 'Bergil',
      rating: 3,
      text: 'Kahve ortalama, fiyatlar biraz yüksek. Ama konum çok merkezi ve kullanışlı.',
      date: '2023-12-31',
      language: 'tr'
    }
  ],
  'shire-supper-club': [
    {
      id: 'ssc-r1',
      authorName: 'Frodo Baggins',
      rating: 5,
      text: 'Comfort food at its absolute best! Every meal feels like a celebration.',
      date: '2024-01-10',
      language: 'en'
    },
    {
      id: 'ssc-r2',
      authorName: 'Merry Brandybuck',
      rating: 5,
      text: 'Harika porsiyonlar ve ev yemeği tadında lezzetler. Hobbit mutfağının en iyisi!',
      date: '2024-01-07',
      language: 'tr'
    },
    {
      id: 'ssc-r3',
      authorName: 'Sam Gamgee',
      rating: 4,
      text: 'Reminds me of home cooking. The seed cake and honey cakes are exceptional.',
      date: '2024-01-05',
      language: 'en'
    },
    {
      id: 'ssc-r4',
      authorName: 'Peregrin Took',
      rating: 5,
      text: 'Seven meals a day never tasted so good! The breakfast menu alone is worth the visit.',
      date: '2024-01-02',
      language: 'en'
    },
    {
      id: 'ssc-r5',
      authorName: 'Rosie Cotton',
      rating: 4,
      text: 'Çok samimi bir atmosfer. Yemekler ev yapımı gibi lezzetli ve doyurucu.',
      date: '2023-12-29',
      language: 'tr'
    }
  ],
  'isengard-industrial': [
    {
      id: 'ii-r1',
      authorName: 'Saruman',
      rating: 2,
      text: 'Efficient service but lacks soul. The mechanized preparation shows in the taste.',
      date: '2024-01-09',
      language: 'en'
    },
    {
      id: 'ii-r2',
      authorName: 'Grima Wormtongue',
      rating: 3,
      text: 'Hızlı servis ama yemekler biraz soğuk. Atmosfer de pek sıcak değil.',
      date: '2024-01-06',
      language: 'tr'
    },
    {
      id: 'ii-r3',
      authorName: 'Uruk Captain',
      rating: 4,
      text: 'Good for quick meals. The meat is well-cooked and portions are substantial.',
      date: '2024-01-04',
      language: 'en'
    },
    {
      id: 'ii-r4',
      authorName: 'Orc Worker',
      rating: 2,
      text: 'Food tastes like it was made in a factory. No warmth or character.',
      date: '2024-01-01',
      language: 'en'
    },
    {
      id: 'ii-r5',
      authorName: 'Dunlending',
      rating: 3,
      text: 'Fiyatlar uygun ama kalite ortalama. Hızlı yemek için uygun bir yer.',
      date: '2023-12-30',
      language: 'tr'
    }
  ],
  'bag-end-bistro': [
    {
      id: 'beb-r1',
      authorName: 'Bilbo Baggins',
      rating: 5,
      text: 'Exquisite hobbit cuisine with a sophisticated twist. Every dish is a delightful surprise.',
      date: '2024-01-08',
      language: 'en'
    },
    {
      id: 'beb-r2',
      authorName: 'Gandalf the Grey',
      rating: 4,
      text: 'Mükemmel bir deneyim! Yemekler yaratıcı ve lezzetli. Özellikle tatlılar harika.',
      date: '2024-01-05',
      language: 'tr'
    },
    {
      id: 'beb-r3',
      authorName: 'Frodo Baggins',
      rating: 5,
      text: 'Feels like dining in the finest hobbit-hole. The attention to detail is remarkable.',
      date: '2024-01-03',
      language: 'en'
    },
    {
      id: 'beb-r4',
      authorName: 'Samwise Gamgee',
      rating: 4,
      text: 'Fancy food done right. Even a simple gardener can appreciate the quality here.',
      date: '2023-12-31',
      language: 'en'
    },
    {
      id: 'beb-r5',
      authorName: 'Lobelia Sackville-Baggins',
      rating: 3,
      text: 'Kalite yüksek ama fiyatlar da o kadar yüksek. Özel günler için uygun.',
      date: '2023-12-28',
      language: 'tr'
    },
    {
      id: 'beb-r6',
      authorName: 'Otho Sackville-Baggins',
      rating: 4,
      text: 'Impressive presentation and flavors. Worth the splurge for special occasions.',
      date: '2023-12-25',
      language: 'en'
    }
  ]
};

// Mock venues with LOTR theming and varied coordinates around Istanbul area
export const mockVenues: Venue[] = [
  {
    id: 'prancing-pony',
    name: 'The Prancing Pony',
    type: 'restaurant',
    coordinates: { latitude: 41.0082, longitude: 28.9784 }, // Sultanahmet area
    rating: 4.5,
    address: '1 Bree Hill, Old Town Quarter',
    photoUrl: '/images/prancing-pony.jpg',
    reviews: mockReviews['prancing-pony']
  },
  {
    id: 'green-dragon',
    name: 'The Green Dragon',
    type: 'bar',
    coordinates: { latitude: 41.0369, longitude: 28.9857 }, // Beyoğlu area
    rating: 4.2,
    address: '42 Shire Lane, Hobbiton District',
    photoUrl: '/images/green-dragon.jpg',
    reviews: mockReviews['green-dragon']
  },
  {
    id: 'eagles-eyrie',
    name: "Eagle's Eyrie Coffee",
    type: 'cafe',
    coordinates: { latitude: 41.0392, longitude: 29.0026 }, // Üsküdar area
    rating: 4.7,
    address: '7 Misty Mountain Peak, Heights Quarter',
    photoUrl: '/images/eagles-eyrie.jpg',
    reviews: mockReviews['eagles-eyrie']
  },
  {
    id: 'rivendell-retreat',
    name: 'Rivendell Retreat',
    type: 'restaurant',
    coordinates: { latitude: 41.0214, longitude: 28.9948 }, // Karaköy area
    rating: 4.9,
    address: '11 Elven Valley Road, Peaceful Gardens',
    photoUrl: '/images/rivendell-retreat.jpg',
    reviews: mockReviews['rivendell-retreat']
  },
  {
    id: 'rohan-riders-tavern',
    name: "Rohan Riders' Tavern",
    type: 'bar',
    coordinates: { latitude: 41.0138, longitude: 28.9496 }, // Fatih area
    rating: 4.1,
    address: '3 Edoras Square, Horsemen Quarter',
    photoUrl: '/images/rohan-riders.jpg',
    reviews: mockReviews['rohan-riders-tavern']
  },
  {
    id: 'minas-tirith-cafe',
    name: 'Minas Tirith Café',
    type: 'cafe',
    coordinates: { latitude: 41.0255, longitude: 28.9744 }, // Eminönü area
    rating: 3.8,
    address: '1 White City Citadel, Tower District',
    photoUrl: '/images/minas-tirith.jpg',
    reviews: mockReviews['minas-tirith-cafe']
  },
  {
    id: 'shire-supper-club',
    name: 'Shire Supper Club',
    type: 'restaurant',
    coordinates: { latitude: 41.0351, longitude: 28.9865 }, // Galata area
    rating: 4.6,
    address: '9 Bagshot Row, Green Hill District',
    photoUrl: '/images/shire-supper.jpg',
    reviews: mockReviews['shire-supper-club']
  },
  {
    id: 'isengard-industrial',
    name: 'Isengard Industrial Kitchen',
    type: 'restaurant',
    coordinates: { latitude: 41.0186, longitude: 29.0025 }, // Kadıköy area
    rating: 2.9,
    address: '666 Orthanc Tower, Industrial Zone',
    photoUrl: '/images/isengard-industrial.jpg',
    reviews: mockReviews['isengard-industrial']
  },
  {
    id: 'bag-end-bistro',
    name: 'Bag End Bistro',
    type: 'restaurant',
    coordinates: { latitude: 41.0421, longitude: 28.9885 }, // Şişli area
    rating: 4.4,
    address: '1 Baggins Lane, Upscale Hobbiton',
    photoUrl: '/images/bag-end-bistro.jpg',
    reviews: mockReviews['bag-end-bistro']
  }
];

// Export individual review collections for testing purposes
export { mockReviews };