# Project Structure

## Architecture Principles
- **KISS Principle** - Clear separation between presentation, state management, and backend services
- **Context-Based State** - React Context for global state management
- **Type Safety** - Full TypeScript with strict interfaces
- **Server Actions** - Backend logic isolated in Next.js Server Actions

## Directory Structure

```
app/
├── layout.tsx              # Root layout with context providers
├── page.tsx                # Main page with view toggle
├── globals.css             # Theme variables and base styles
├── components/             # React components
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
├── contexts/               # React Context providers
│   ├── LocationContext.tsx # Geolocation state
│   ├── VenueContext.tsx    # Venues and sorting state
│   └── I18nContext.tsx     # Language and translations
├── actions/                # Next.js Server Actions
│   └── oracle.ts           # Server action for Bedrock integration
├── lib/                    # Utilities and data
│   ├── types.ts            # TypeScript interfaces
│   ├── mockData.ts         # Mock venues and reviews
│   ├── translations.ts     # i18n strings (EN/TR)
│   └── utils.ts            # Helper functions
└── hooks/                  # Custom React hooks
    ├── useGeolocation.ts   # Browser geolocation hook
    └── useOracle.ts        # Oracle invocation hook
```

## Component Patterns
- **Functional components** with hooks only
- **Props-based composition** for reusability
- **Context consumption** via useContext hooks
- **Framer Motion** for animations
- **Tailwind CSS** classes for styling

## Data Flow
1. **Geolocation** → LocationContext → VenueContext (distance calculation)
2. **User interaction** → Context update → Component re-render
3. **Oracle requests** → Server Action → AWS Bedrock → Response

## File Naming Conventions
- **Components**: PascalCase (e.g., `VenueCard.tsx`)
- **Hooks**: camelCase with "use" prefix (e.g., `useGeolocation.ts`)
- **Contexts**: PascalCase with "Context" suffix (e.g., `LocationContext.tsx`)
- **Types**: camelCase interfaces in `types.ts`
- **Utilities**: camelCase functions in `utils.ts`

## State Management
- **LocationContext**: User coordinates, geolocation status
- **VenueContext**: Venue list, sorting options, selected venue
- **I18nContext**: Current language, translations, language switching