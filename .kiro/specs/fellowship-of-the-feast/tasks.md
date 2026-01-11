# Implementation Plan: Fellowship of the Feast

## Overview

This plan implements a LOTR-themed food finder app using Next.js 14, Tailwind CSS, Leaflet maps, and AWS Bedrock for AI review summarization. Tasks are ordered to build foundational elements first, then layer in features incrementally.

## Tasks

- [x] 1. Project Setup and Configuration
  - [x] 1.1 Initialize Next.js 14 project with TypeScript and Tailwind CSS
    - Run `npx create-next-app@14` with App Router
    - Configure Tailwind with custom theme colors
    - Install dependencies: framer-motion, lucide-react, react-leaflet, leaflet, @aws-sdk/client-bedrock-agent-runtime
    - _Requirements: 8.1, 8.2_

  - [x] 1.2 Set up globals.css with LOTR theme variables
    - Define CSS variables for parchment (#F5E6C8), forest green (#2F3E2F), forged iron (#1A1A1A), ring gold (#D4AF37)
    - Import Cinzel and Inter fonts from Google Fonts
    - Set base styles for body and typography
    - _Requirements: 8.1, 8.2, 8.3_

  - [x] 1.3 Create TypeScript interfaces in lib/types.ts
    - Define Venue, Review, Coordinates, VenueWithDistance interfaces
    - Define OracleRequest, Prophecy, OracleResponse interfaces
    - Define state interfaces: LocationState, VenueState, I18nState
    - Define type aliases: VenueCategory, SortOption, Locale, ViewMode
    - _Requirements: 10.1_

  - [ ]* 1.4 Write property test for mock data type conformance
    - **Property 11: Mock Data Type Conformance**
    - **Validates: Requirements 10.2, 10.3**

- [x] 2. Mock Data and Utilities
  - [x] 2.1 Create mock venue and review data in lib/mockData.ts
    - Create 8-10 LOTR-themed venues (Prancing Pony, Green Dragon, etc.)
    - Include varied categories, ratings, and distances
    - Add 5-10 reviews per venue with mixed languages
    - _Requirements: 10.2, 10.3, 10.4_

  - [x] 2.2 Implement utility functions in lib/utils.ts
    - calculateDistance(coord1, coord2): Haversine formula
    - sortVenues(venues, sortOption): sorting logic
    - formatDistance(km): localized distance string
    - _Requirements: 2.2_

  - [ ]* 2.3 Write property test for sorting correctness
    - **Property 4: Sorting Correctness**
    - **Validates: Requirements 2.2, 2.3**

- [x] 3. Internationalization System
  - [x] 3.1 Create translations in lib/translations.ts
    - Define all UI strings in English and Turkish
    - Include app title, view labels, sort options, oracle messages
    - _Requirements: 7.5_

  - [x] 3.2 Implement I18nContext in contexts/I18nContext.tsx
    - Create context with locale state and translation function
    - Implement localStorage persistence for language preference
    - Provide setLocale function for language switching
    - _Requirements: 7.2, 7.3_

  - [ ]* 3.3 Write property tests for i18n
    - **Property 8: Translation Completeness**
    - **Property 9: Language Persistence Round-Trip**
    - **Validates: Requirements 7.3, 7.5**

- [x] 4. Location and Venue Context
  - [x] 4.1 Implement useGeolocation hook in hooks/useGeolocation.ts
    - Request browser geolocation on mount
    - Handle permission denied, timeout, and position unavailable errors
    - Return coordinates, loading, error, and permissionDenied states
    - _Requirements: 1.1, 1.2, 1.3_

  - [x] 4.2 Implement LocationContext in contexts/LocationContext.tsx
    - Wrap useGeolocation hook in context provider
    - Expose location state to all components
    - _Requirements: 1.1, 1.2, 1.3_

  - [x] 4.3 Implement VenueContext in contexts/VenueContext.tsx
    - Load mock venues and calculate distances from user location
    - Manage selectedVenue, sortOption, and loading states
    - Implement venue sorting when sortOption changes
    - _Requirements: 1.4, 2.2, 4.3_

  - [ ]* 4.4 Write property tests for venue and location
    - **Property 2: Venue Fetching on Location**
    - **Property 5: View Toggle State Preservation**
    - **Validates: Requirements 1.4, 4.2, 4.3**

- [x] 5. Checkpoint - Core Infrastructure
  - Ensure all tests pass, ask the user if questions arise.

- [x] 6. UI Components - Basic Elements
  - [x] 6.1 Create RingRating component in components/RingRating.tsx
    - Accept rating prop (1-5)
    - Render filled and empty ring icons using Lucide
    - Apply gold color to filled rings
    - _Requirements: 8.4_

  - [ ]* 6.2 Write property test for ring rating rendering
    - **Property 10: Ring Rating Rendering**
    - **Validates: Requirements 8.4**

  - [x] 6.3 Create LanguageToggle component in components/LanguageToggle.tsx
    - Display EN/TR toggle buttons
    - Use I18nContext to switch locale
    - Style with parchment/gold theme
    - _Requirements: 7.1_

  - [x] 6.4 Create Header component in components/Header.tsx
    - Display app title in Cinzel font
    - Include LanguageToggle component
    - Fixed position with parchment background
    - _Requirements: 7.1, 8.3_

  - [x] 6.5 Create ViewToggle component in components/ViewToggle.tsx
    - Ring-styled toggle switch
    - Animate between map and list states with Framer Motion
    - Emit view change callback
    - _Requirements: 4.1, 4.2, 4.4_

  - [x] 6.6 Create ForgingLoader component in components/ForgingLoader.tsx
    - Animated pulsing ring with gold glow
    - "Forging..." text in Cinzel font
    - _Requirements: 5.3_

- [x] 7. UI Components - Venue Display
  - [x] 7.1 Create VenueCard component in components/VenueCard.tsx
    - Display venue name, category icon, distance, RingRating
    - Parchment card styling with gold border on hover
    - Include OracleButton
    - Click handler for selection
    - _Requirements: 1.5, 5.1_

  - [ ]* 7.2 Write property test for venue display completeness
    - **Property 3: Venue Display Completeness**
    - **Validates: Requirements 1.5**

  - [x] 7.3 Create ProphecyDisplay component in components/ProphecyDisplay.tsx
    - Glowing gold border with animation
    - Display vibe, feast (2 dishes), and warning sections
    - Scroll/parchment styling
    - _Requirements: 5.4, 5.5_

  - [x] 7.4 Create VenueModal component in components/VenueModal.tsx
    - Expanded venue details view
    - Include ProphecyDisplay when prophecy available
    - Slide-up animation with Framer Motion
    - Close button and backdrop
    - _Requirements: 2.5, 3.4_

- [-] 8. AWS Bedrock Integration
  - [x] 8.1 Create Oracle server action in actions/oracle.ts
    - Initialize BedrockAgentRuntimeClient
    - Implement invokeOracle function with InvokeAgentCommand
    - Format reviews into prompt with system instructions
    - Handle streaming response and aggregate completion
    - Parse JSON response into Prophecy structure
    - Handle errors gracefully
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

  - [x] 8.2 Create useOracle hook in hooks/useOracle.ts
    - Manage loading, prophecy, and error states
    - Call server action and handle response
    - Provide retry functionality
    - _Requirements: 5.2, 5.6_

  - [x] 8.3 Create OracleButton component in components/OracleButton.tsx
    - "Consult the Oracle" button with thematic styling
    - Show ForgingLoader when loading
    - Trigger useOracle hook on click
    - _Requirements: 5.1, 5.3_

  - [ ]* 8.4 Write property tests for Oracle
    - **Property 6: Oracle Request Data Integrity**
    - **Property 7: Prophecy Structure Validity**
    - **Validates: Requirements 5.2, 5.4, 5.5**

- [x] 9. Checkpoint - Components Complete
  - Ensure all tests pass, ask the user if questions arise.

- [x] 10. Map View Implementation
  - [x] 10.1 Create MapView component in components/MapView.tsx
    - Initialize Leaflet map with sepia/vintage tile layer
    - Display user location marker
    - Display venue markers with custom ring/shield icons
    - Handle marker click to select venue
    - Center on user location with appropriate zoom
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

  - [x] 10.2 Create custom map marker icons
    - Design ring or shield SVG icons
    - Create highlighted variant for selected venue
    - _Requirements: 3.3_

- [x] 11. List View Implementation
  - [x] 11.1 Create ListView component in components/ListView.tsx
    - Render scrollable list of VenueCard components
    - Include sort controls (Wisdom/Distance/Glory)
    - Handle venue selection
    - _Requirements: 2.1, 2.2, 2.4_

  - [x] 11.2 Create SortControls component in components/SortControls.tsx
    - Three sort option buttons with thematic styling
    - Highlight active sort option
    - Update VenueContext sortOption on click
    - _Requirements: 2.2, 2.4_

- [x] 12. Main Page Assembly
  - [x] 12.1 Create root layout in app/layout.tsx
    - Wrap with all context providers (I18n, Location, Venue)
    - Set up metadata and fonts
    - Include global styles
    - _Requirements: 7.2_

  - [x] 12.2 Create main page in app/page.tsx
    - Include Header component
    - Include ViewToggle component
    - Conditionally render MapView or ListView based on view state
    - Include VenueModal for selected venue
    - Handle loading and error states for location
    - _Requirements: 1.1, 4.2_

- [x] 13. Final Polish and Integration
  - [x] 13.1 Add Framer Motion animations throughout
    - Page transitions between views
    - Card hover effects
    - Modal enter/exit animations
    - _Requirements: 4.4, 8.6_

  - [x] 13.2 Implement responsive design adjustments
    - Mobile-first layout
    - Touch-friendly tap targets
    - Adaptive component sizing
    - _Requirements: 9.1, 9.2, 9.3, 9.4_

  - [x] 13.3 Add environment variable configuration
    - Create .env.example with BEDROCK_AGENT_ID, BEDROCK_AGENT_ALIAS_ID, AWS_REGION
    - Document setup in README
    - _Requirements: 6.1_

- [x] 14. Final Checkpoint
  - Ensure all tests pass, ask the user if questions arise.
  - Verify all requirements are implemented
  - Test bilingual support end-to-end
  - Test Oracle integration with mock reviews

## Notes

- Tasks marked with `*` are optional property-based tests that can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties
- Unit tests validate specific examples and edge cases
