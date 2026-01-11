# Design Document: Fellowship of the Feast

## Overview

Fellowship of the Feast is a Next.js 14 application that combines geolocation-based venue discovery with an immersive Lord of the Rings visual theme. The app uses Leaflet for map rendering with custom sepia tiles, AWS Bedrock for AI-powered review summarization, and a comprehensive i18n system for English/Turkish support.

The architecture follows the KISS principle with a clear separation between presentation (React components), state management (React Context), and backend services (Next.js Server Actions for Bedrock integration).

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Client (Browser)                          │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │  Map View    │  │  List View   │  │  Venue Detail Modal  │  │
│  │  (Leaflet)   │  │  (Cards)     │  │  + Oracle Summary    │  │
│  └──────────────┘  └──────────────┘  └──────────────────────┘  │
│                              │                                   │
│  ┌───────────────────────────┴───────────────────────────────┐  │
│  │                    App Context Layer                       │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐   │  │
│  │  │ Location    │  │ Venue       │  │ i18n            │   │  │
│  │  │ Context     │  │ Context     │  │ Context         │   │  │
│  │  └─────────────┘  └─────────────┘  └─────────────────┘   │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Next.js Server (API Layer)                    │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              Server Action: invokeOracle                  │   │
│  │  - Receives reviews array                                 │   │
│  │  - Calls AWS Bedrock Agent                                │   │
│  │  - Returns structured summary                             │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    AWS Bedrock Agent Runtime                     │
│  - Agent ID & Alias configured in environment                    │
│  - System prompt for gastronomical sage persona                  │
│  - Streaming response decoded and aggregated                     │
└─────────────────────────────────────────────────────────────────┘
```

## Components and Interfaces

### Component Hierarchy

```
app/
├── layout.tsx              # Root layout with providers
├── page.tsx                # Main page with view toggle
├── globals.css             # Theme variables and base styles
│
├── components/
│   ├── Header.tsx          # App header with language toggle
│   ├── ViewToggle.tsx      # Map/List toggle switch (ring-styled)
│   ├── MapView.tsx         # Leaflet map with custom tiles
│   ├── ListView.tsx        # Scrollable venue cards
│   ├── VenueCard.tsx       # Individual venue display
│   ├── VenueModal.tsx      # Expanded venue details
│   ├── RingRating.tsx      # 1-5 ring rating display
│   ├── OracleButton.tsx    # "Consult the Oracle" trigger
│   ├── ProphecyDisplay.tsx # AI summary display box
│   ├── ForgingLoader.tsx   # Loading animation
│   └── LanguageToggle.tsx  # EN/TR switcher
│
├── contexts/
│   ├── LocationContext.tsx # Geolocation state
│   ├── VenueContext.tsx    # Venues and sorting state
│   └── I18nContext.tsx     # Language and translations
│
├── actions/
│   └── oracle.ts           # Server action for Bedrock
│
├── lib/
│   ├── types.ts            # TypeScript interfaces
│   ├── mockData.ts         # Mock venues and reviews
│   ├── translations.ts     # i18n strings (EN/TR)
│   └── utils.ts            # Helper functions
│
└── hooks/
    ├── useGeolocation.ts   # Browser geolocation hook
    └── useOracle.ts        # Oracle invocation hook
```

### Core Interfaces

```typescript
// lib/types.ts

export type VenueCategory = 'restaurant' | 'bar' | 'coffee';
export type SortOption = 'wisdom' | 'distance' | 'glory';
export type Locale = 'en' | 'tr';
export type ViewMode = 'map' | 'list';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Venue {
  id: string;
  name: string;
  category: VenueCategory;
  coordinates: Coordinates;
  rating: number;           // 1-5 scale
  reviewCount: number;
  address: string;
  imageUrl?: string;
  reviews: Review[];
}

export interface Review {
  id: string;
  authorName: string;
  rating: number;
  text: string;
  date: string;
  language: Locale;
}

export interface VenueWithDistance extends Venue {
  distance: number;         // in kilometers
}

export interface OracleRequest {
  reviews: Review[];
  venueId: string;
}

export interface Prophecy {
  vibe: string;             // Atmosphere summary
  feast: string[];          // Top 2 recommended dishes
  warning: string | null;   // Consistent complaint (if any)
}

export interface OracleResponse {
  success: boolean;
  prophecy?: Prophecy;
  error?: string;
}

export interface LocationState {
  coordinates: Coordinates | null;
  loading: boolean;
  error: string | null;
  permissionDenied: boolean;
}

export interface VenueState {
  venues: VenueWithDistance[];
  selectedVenue: VenueWithDistance | null;
  sortOption: SortOption;
  loading: boolean;
}

export interface I18nState {
  locale: Locale;
  t: (key: string) => string;
  setLocale: (locale: Locale) => void;
}
```

### Component Specifications

#### Header Component
- Displays app title "Fellowship of the Feast" in Cinzel font
- Contains LanguageToggle component
- Fixed position at top of viewport
- Parchment background with gold border accent

#### ViewToggle Component
- Ring-styled toggle switch
- Animates between "The Map" and "The Scroll" states
- Uses Framer Motion for smooth transitions
- Emits view change events to parent

#### MapView Component
- Uses react-leaflet with custom sepia tile layer
- Tile URL: Stamen Watercolor or custom sepia filter on OpenStreetMap
- Custom marker icons (ring or shield SVG)
- Marker click opens VenueModal
- Centers on user location with appropriate zoom

#### ListView Component
- Virtualized scrolling for performance
- Renders VenueCard components
- Sorting controls at top (Wisdom/Distance/Glory)
- Pull-to-refresh on mobile

#### VenueCard Component
- Displays: name, category icon, distance, RingRating
- Parchment card styling with gold border on hover
- Click expands to VenueModal
- Contains OracleButton

#### RingRating Component
- Renders 1-5 ring icons
- Filled rings for rating value, empty for remainder
- Gold color (#D4AF37) for filled rings
- Accepts rating prop (number)

#### ProphecyDisplay Component
- Glowing gold border animation
- Displays Prophecy sections: Vibe, Feast, Warning
- Styled as ancient scroll/parchment
- Fade-in animation on load

#### ForgingLoader Component
- Animated ring being forged
- Pulsing gold glow effect
- "Forging..." text in Cinzel font

## Data Models

### Mock Data Structure

```typescript
// lib/mockData.ts

export const mockVenues: Venue[] = [
  {
    id: 'prancing-pony',
    name: 'The Prancing Pony',
    category: 'restaurant',
    coordinates: { latitude: 41.0082, longitude: 28.9784 },
    rating: 4.5,
    reviewCount: 127,
    address: '1 Bree Hill, Middle Earth',
    reviews: [
      {
        id: 'r1',
        authorName: 'Strider',
        rating: 5,
        text: 'Best ale in Bree. The lamb stew is legendary.',
        date: '2024-01-15',
        language: 'en'
      },
      // ... more reviews
    ]
  },
  // ... more venues
];
```

### Translation Structure

```typescript
// lib/translations.ts

export const translations = {
  en: {
    'app.title': 'Fellowship of the Feast',
    'view.map': 'The Map',
    'view.list': 'The Scroll',
    'sort.wisdom': 'Wisdom',
    'sort.distance': 'Distance',
    'sort.glory': 'Glory',
    'oracle.consult': 'Consult the Oracle',
    'oracle.forging': 'Forging...',
    'oracle.prophecy': 'The Prophecy',
    'oracle.vibe': 'The Vibe',
    'oracle.feast': 'The Feast',
    'oracle.warning': 'The Warning',
    'oracle.error': 'The Oracle is silent. Try again.',
    'location.denied': 'Location access denied. Enter manually.',
    'location.searching': 'Seeking your location...',
    'venue.distance': '{distance} km away',
    'venue.reviews': '{count} reviews',
    // ... more translations
  },
  tr: {
    'app.title': 'Ziyafet Kardeşliği',
    'view.map': 'Harita',
    'view.list': 'Liste',
    'sort.wisdom': 'Bilgelik',
    'sort.distance': 'Mesafe',
    'sort.glory': 'Şöhret',
    'oracle.consult': 'Kahine Danış',
    'oracle.forging': 'Dövülüyor...',
    'oracle.prophecy': 'Kehanet',
    'oracle.vibe': 'Atmosfer',
    'oracle.feast': 'Ziyafet',
    'oracle.warning': 'Uyarı',
    'oracle.error': 'Kahin sessiz. Tekrar dene.',
    'location.denied': 'Konum erişimi reddedildi. Manuel girin.',
    'location.searching': 'Konumunuz aranıyor...',
    'venue.distance': '{distance} km uzakta',
    'venue.reviews': '{count} yorum',
    // ... more translations
  }
};
```

### AWS Bedrock Server Action

```typescript
// actions/oracle.ts
'use server'

import {
  BedrockAgentRuntimeClient,
  InvokeAgentCommand,
} from '@aws-sdk/client-bedrock-agent-runtime';
import { OracleRequest, OracleResponse, Prophecy } from '@/lib/types';

const client = new BedrockAgentRuntimeClient({
  region: process.env.AWS_REGION || 'us-east-1',
});

export async function invokeOracle(request: OracleRequest): Promise<OracleResponse> {
  const { reviews, venueId } = request;
  
  const reviewTexts = reviews
    .slice(0, 10)
    .map((r, i) => `Review ${i + 1} (${r.rating}/5): ${r.text}`)
    .join('\n');

  const prompt = `Analyze these restaurant reviews and provide a summary:

${reviewTexts}

Respond in JSON format:
{
  "vibe": "One sentence about atmosphere",
  "feast": ["Dish 1", "Dish 2"],
  "warning": "One complaint or null"
}`;

  try {
    const command = new InvokeAgentCommand({
      agentId: process.env.BEDROCK_AGENT_ID!,
      agentAliasId: process.env.BEDROCK_AGENT_ALIAS_ID!,
      sessionId: `oracle-${venueId}-${Date.now()}`,
      inputText: prompt,
    });

    const response = await client.send(command);
    let completion = '';

    if (response.completion) {
      for await (const chunkEvent of response.completion) {
        const chunk = chunkEvent.chunk;
        if (chunk?.bytes) {
          completion += new TextDecoder('utf-8').decode(chunk.bytes);
        }
      }
    }

    const prophecy: Prophecy = JSON.parse(completion);
    return { success: true, prophecy };
  } catch (error) {
    console.error('Oracle error:', error);
    return { 
      success: false, 
      error: 'The Oracle is silent. Please try again.' 
    };
  }
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*



### Property 1: Geolocation State Consistency

*For any* geolocation permission grant event, the LocationContext SHALL update coordinates to match the browser-provided position, and loading SHALL transition to false.

**Validates: Requirements 1.2**

### Property 2: Venue Fetching on Location

*For any* valid coordinates stored in LocationContext, the VenueContext SHALL contain venues filtered to within the configured radius, each with a calculated distance property.

**Validates: Requirements 1.4**

### Property 3: Venue Display Completeness

*For any* Venue object rendered as a VenueCard, the output SHALL contain the venue name, distance value, category indicator, and RingRating component.

**Validates: Requirements 1.5**

### Property 4: Sorting Correctness

*For any* list of VenueWithDistance objects and any SortOption:
- "distance" → venues ordered by ascending distance
- "glory" → venues ordered by descending rating
- "wisdom" → venues ordered by descending (rating × reviewCount)

**Validates: Requirements 2.2, 2.3**

### Property 5: View Toggle State Preservation

*For any* selected venue and any view toggle action, the selectedVenue in VenueContext SHALL remain unchanged after the view transition completes.

**Validates: Requirements 4.2, 4.3**

### Property 6: Oracle Request Data Integrity

*For any* Oracle invocation, the request SHALL contain exactly the last 10 reviews (or all reviews if fewer than 10) from the selected venue, each with rating and text fields.

**Validates: Requirements 5.2**

### Property 7: Prophecy Structure Validity

*For any* successful OracleResponse, the prophecy object SHALL contain: a non-empty vibe string, a feast array with exactly 2 string elements, and a warning that is either a string or null.

**Validates: Requirements 5.4, 5.5**

### Property 8: Translation Completeness

*For any* translation key used in the application, both the 'en' and 'tr' locale objects SHALL contain a non-empty string value for that key.

**Validates: Requirements 7.5**

### Property 9: Language Persistence Round-Trip

*For any* locale selection, storing to localStorage and then retrieving SHALL return the same locale value.

**Validates: Requirements 7.3**

### Property 10: Ring Rating Rendering

*For any* rating value n where 1 ≤ n ≤ 5, the RingRating component SHALL render exactly ⌊n⌋ filled ring icons and (5 - ⌊n⌋) empty ring icons.

**Validates: Requirements 8.4**

### Property 11: Mock Data Type Conformance

*For any* venue in mockVenues, the object SHALL conform to the Venue interface with all required fields present and correctly typed.

**Validates: Requirements 10.2, 10.3**

## Error Handling

### Geolocation Errors

| Error Condition | Handling Strategy |
|-----------------|-------------------|
| Permission denied | Set `permissionDenied: true`, display fallback UI with manual entry option |
| Position unavailable | Set `error` message, allow retry |
| Timeout | Set `error` message, allow retry |

### Oracle/Bedrock Errors

| Error Condition | Handling Strategy |
|-----------------|-------------------|
| Network failure | Return `{ success: false, error: 'Network error' }`, show retry button |
| Bedrock timeout | Return `{ success: false, error: 'Oracle timeout' }`, show retry button |
| Invalid response format | Catch JSON parse error, return generic error message |
| Missing credentials | Log server-side, return generic error to client |

### Data Validation Errors

| Error Condition | Handling Strategy |
|-----------------|-------------------|
| Invalid venue data | Filter out malformed venues, log warning |
| Missing translations | Fall back to English, log missing key |
| Invalid coordinates | Reject and show error message |

## Testing Strategy

### Testing Framework

- **Unit Testing**: Vitest with React Testing Library
- **Property-Based Testing**: fast-check library
- **E2E Testing**: Playwright (optional, for critical flows)

### Unit Tests

Unit tests will cover:
- Component rendering with various props
- Context state updates
- Utility function edge cases
- Error boundary behavior
- Loading state transitions

### Property-Based Tests

Each correctness property will be implemented as a property-based test using fast-check:

```typescript
// Example: Property 4 - Sorting Correctness
import { fc } from 'fast-check';
import { sortVenues } from '@/lib/utils';

// Feature: fellowship-of-the-feast, Property 4: Sorting Correctness
// Validates: Requirements 2.2, 2.3
test('sorting by distance produces ascending order', () => {
  fc.assert(
    fc.property(
      fc.array(venueWithDistanceArbitrary, { minLength: 2 }),
      (venues) => {
        const sorted = sortVenues(venues, 'distance');
        for (let i = 1; i < sorted.length; i++) {
          expect(sorted[i].distance).toBeGreaterThanOrEqual(sorted[i - 1].distance);
        }
      }
    ),
    { numRuns: 100 }
  );
});
```

### Test Configuration

- Minimum 100 iterations per property test
- Each property test tagged with feature name and property number
- Tests co-located with source files using `.test.ts` suffix

### Test Coverage Goals

| Category | Target Coverage |
|----------|-----------------|
| Utility functions | 90%+ |
| Context reducers | 85%+ |
| Component logic | 80%+ |
| Server actions | 75%+ |

### Mocking Strategy

- **Geolocation API**: Mock with configurable success/failure responses
- **AWS Bedrock**: Mock at server action level for unit tests
- **localStorage**: Use in-memory mock for i18n persistence tests
- **Leaflet**: Mock map container for component tests
