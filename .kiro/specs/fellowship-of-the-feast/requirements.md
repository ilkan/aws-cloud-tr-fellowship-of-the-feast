# Requirements Document

## Introduction

Fellowship of the Feast is a mobile-responsive web application that helps users discover nearby food and drink venues (restaurants, bars, coffee shops) based on their geolocation. The app features a visual theme inspired by "The Fellowship of the Ring" with parchment textures, gold accents, and fantasy typography. It supports English and Turkish languages and integrates AWS Bedrock to provide AI-powered review summaries.

## Glossary

- **App**: The Fellowship of the Feast web application
- **Venue**: A food or drink establishment (restaurant, bar, or coffee shop)
- **Map_View**: The full-screen map display showing venue locations ("Middle Earth" style)
- **List_View**: The scrollable list of venues ("The Scroll" view)
- **Oracle**: The AWS Bedrock Agent that summarizes reviews
- **Prophecy**: The AI-generated summary of venue reviews
- **Ring_Rating**: A 1-5 rating displayed as ring icons instead of stars
- **User**: A person using the application to find venues
- **Locale**: The selected language (English or Turkish)

## Requirements

### Requirement 1: Geolocation and Venue Discovery

**User Story:** As a user, I want the app to detect my location and show nearby food venues, so that I can quickly find places to eat or drink.

#### Acceptance Criteria

1. WHEN the App loads, THE App SHALL request user geolocation permission
2. WHEN geolocation is granted, THE App SHALL retrieve the user's current coordinates
3. WHEN geolocation is denied, THE App SHALL display a fallback message and allow manual location entry
4. WHEN coordinates are available, THE App SHALL fetch and display venues within a reasonable radius
5. THE App SHALL display each venue with name, distance, Ring_Rating, and category (restaurant/bar/coffee)

### Requirement 2: Venue Listing and Sorting

**User Story:** As a user, I want to view venues in a list format with sorting options, so that I can find the best option based on my preferences.

#### Acceptance Criteria

1. WHEN List_View is active, THE App SHALL display venues as scrollable cards
2. THE App SHALL support sorting by "Wisdom" (relevance), "Distance" (proximity), and "Glory" (ratings)
3. WHEN a sort option is selected, THE App SHALL reorder the venue list accordingly
4. THE App SHALL display the current sort method visually
5. WHEN a venue card is tapped, THE App SHALL show expanded venue details

### Requirement 3: Map View Display

**User Story:** As a user, I want to see venues on an interactive map with a fantasy aesthetic, so that I can visualize their locations relative to me.

#### Acceptance Criteria

1. WHEN Map_View is active, THE App SHALL render a full-screen map with sepia/vintage tile styling
2. THE App SHALL display the user's current location on the map
3. THE App SHALL display custom markers (shield or ring icons) for each venue
4. WHEN a marker is clicked, THE App SHALL open a scroll-styled modal with venue details
5. THE App SHALL allow panning and zooming on the map

### Requirement 4: View Toggle

**User Story:** As a user, I want to switch between map and list views easily, so that I can choose my preferred way of browsing venues.

#### Acceptance Criteria

1. THE App SHALL provide a toggle switch styled as a thematic element (sword/ring)
2. WHEN the toggle is activated, THE App SHALL switch between Map_View and List_View
3. THE App SHALL preserve the current venue selection when switching views
4. THE App SHALL animate the transition between views smoothly

### Requirement 5: AI Review Summarization (The Oracle)

**User Story:** As a user, I want to get an AI-generated summary of venue reviews, so that I can quickly understand the overall sentiment without reading all reviews.

#### Acceptance Criteria

1. THE App SHALL display a "Consult the Oracle" button on each venue card
2. WHEN the button is clicked, THE App SHALL send the last 10 reviews to the backend
3. WHILE the Oracle is processing, THE App SHALL display a "Forging..." loading animation
4. WHEN the Oracle responds, THE App SHALL display the Prophecy in a glowing bordered box
5. THE Prophecy SHALL include: atmosphere summary, top 2 recommended dishes, and one consistent complaint (if any)
6. IF the Oracle request fails, THEN THE App SHALL display an error message and allow retry

### Requirement 6: AWS Bedrock Integration

**User Story:** As a developer, I want the backend to securely communicate with AWS Bedrock, so that review summarization is handled server-side.

#### Acceptance Criteria

1. THE App SHALL use a Next.js server action to handle Bedrock requests
2. THE Server_Action SHALL use @aws-sdk/client-bedrock-agent-runtime to invoke the agent
3. THE Server_Action SHALL pass reviews with a system prompt instructing concise, helpful summarization
4. THE Server_Action SHALL return the summary as JSON to the client
5. THE Server_Action SHALL handle errors gracefully and return appropriate error responses

### Requirement 7: Bilingual Support (i18n)

**User Story:** As a user, I want to use the app in English or Turkish, so that I can navigate in my preferred language.

#### Acceptance Criteria

1. THE App SHALL provide a language toggle (EN/TR) in the header
2. WHEN a language is selected, THE App SHALL update all static labels to the selected Locale
3. THE App SHALL persist the language preference across sessions
4. THE Oracle SHALL detect input language and respond in the same language
5. THE App SHALL support all UI elements in both English and Turkish

### Requirement 8: LOTR Visual Theme

**User Story:** As a user, I want the app to have an immersive Lord of the Rings aesthetic, so that the experience feels thematic and engaging.

#### Acceptance Criteria

1. THE App SHALL use parchment textures (#F5E6C8), forest greens (#2F3E2F), and forged iron (#1A1A1A) as background colors
2. THE App SHALL use Ring Gold (#D4AF37) for ratings and primary interactive elements
3. THE App SHALL use Cinzel or MedievalSharp fonts for headers and Inter/Lato for body text
4. THE App SHALL display ratings as 1-5 ring icons instead of stars
5. THE App SHALL apply rustic styling to all icons using Lucide-React
6. THE App SHALL use Framer Motion for smooth UI transitions

### Requirement 9: Mobile Responsiveness

**User Story:** As a user, I want the app to work well on my mobile device, so that I can find food venues on the go.

#### Acceptance Criteria

1. THE App SHALL be fully responsive across mobile, tablet, and desktop viewports
2. THE App SHALL prioritize touch-friendly interactions on mobile devices
3. THE App SHALL adapt layout and component sizes based on screen width
4. THE App SHALL maintain readability and usability at all supported screen sizes

### Requirement 10: Data Structure and Mock Data

**User Story:** As a developer, I want well-typed interfaces and mock data, so that the app can be developed and tested before integrating real APIs.

#### Acceptance Criteria

1. THE App SHALL define TypeScript interfaces for Venue, Review, and Location data
2. THE App SHALL include mock venue data structured for future Google Places API integration
3. THE App SHALL include mock review data for testing Oracle functionality
4. THE Mock_Data SHALL include venues with varied ratings, distances, and categories
