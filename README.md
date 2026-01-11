# Fellowship of the Feast

A Lord of the Rings-themed food discovery app that helps users find nearby restaurants, bars, and coffee shops with AI-powered review summaries.

## Features

- **Geolocation-based venue discovery** - Automatically detects your location and shows nearby establishments
- **Dual view modes** - Interactive map view ("Middle Earth" style) and scrollable list view ("The Scroll")
- **AI-powered review summaries** - AWS Bedrock integration provides "Oracle" summaries called "Prophecies"
- **Bilingual support** - English and Turkish localization with persistent language selection
- **Fantasy theming** - LOTR-inspired UI with custom ring ratings, themed venue names, and immersive terminology

## Tech Stack

- **Next.js 14** with App Router and TypeScript
- **React** functional components with hooks
- **Tailwind CSS** for styling with custom LOTR theme
- **Framer Motion** for animations and transitions
- **React Leaflet** for interactive maps
- **AWS Bedrock** for AI-powered review summarization

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Google Maps API key (for venue data)
- AWS account with Bedrock access (for Oracle functionality - optional)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd fellowship-of-the-feast
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Configure your environment variables in `.env.local`:

#### Required for Google Places API:
- `GOOGLE_MAPS_API_KEY` - Google Maps API key for venue data and reviews
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` - Public Google Maps API key

#### Required for Oracle (AI) Functionality:
- `BEDROCK_AGENT_ID` - Your AWS Bedrock Agent ID
- `BEDROCK_AGENT_ALIAS_ID` - Your Bedrock Agent Alias (usually "TSTALIASID" for testing)
- `AWS_REGION` - AWS region where your Bedrock agent is deployed (e.g., "us-east-1")

#### AWS Authentication:
The app uses AWS SDK which supports multiple authentication methods:
- **IAM Roles** (recommended for production)
- **AWS CLI profiles** (recommended for development)
- **Environment variables** (AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY)

### AWS Bedrock Setup (Oracle Functionality)

The Oracle feature requires AWS Bedrock to provide AI-powered review summaries. You have two setup options:

#### Option 1: Automated Setup (Recommended)
```bash
# Ensure AWS CLI is configured
aws configure

# Run the automated setup script
./scripts/setup-bedrock-agent.sh

# Test the configuration
node scripts/test-oracle.js
```

#### Option 2: Manual Setup
Follow the detailed [AWS Setup Guide](AWS_SETUP.md) for step-by-step instructions.

**Quick Manual Steps:**
1. Enable Bedrock model access (Anthropic Claude 3 Sonnet)
2. Create IAM role with Bedrock permissions
3. Create Bedrock agent with Oracle instructions
4. Create agent alias
5. Update `.env.local` with agent details

**Note:** The app will work without AWS setup, but Oracle functionality will be disabled.

### Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Testing

Run the test suite:
```bash
# Unit tests
npm run test

# Property-based tests
npm run test:property

# Coverage report
npm run test:coverage
```

### Utility Scripts

The project includes several utility scripts to help with setup and testing:

```bash
# AWS Bedrock setup (automated)
./scripts/setup-bedrock-agent.sh

# Test Oracle configuration
node scripts/test-oracle.js

# Manual setup guide
cat scripts/setup-bedrock-manual.md
```

### Building for Production

```bash
npm run build
npm run start
```

## Project Structure

```
app/                    # Next.js App Router pages
├── layout.tsx         # Root layout with context providers
├── page.tsx           # Main application page
└── globals.css        # Global styles and LOTR theme

components/            # React components
├── Header.tsx         # App header with language toggle
├── ViewToggle.tsx     # Map/List view switcher
├── MapView.tsx        # Leaflet map with custom styling
├── ListView.tsx       # Scrollable venue list
├── VenueCard.tsx      # Individual venue display
├── VenueModal.tsx     # Expanded venue details
├── RingRating.tsx     # LOTR-themed rating display
├── OracleButton.tsx   # AI consultation trigger
├── ProphecyDisplay.tsx # AI summary display
└── ...

contexts/              # React Context providers
├── LocationContext.tsx # Geolocation state management
├── VenueContext.tsx   # Venue data and sorting
└── I18nContext.tsx    # Internationalization

lib/                   # Utilities and data
├── types.ts           # TypeScript interfaces
├── mockData.ts        # Mock venue and review data
├── translations.ts    # English/Turkish translations
└── utils.ts           # Helper functions

actions/               # Next.js Server Actions
└── oracle.ts          # AWS Bedrock integration

hooks/                 # Custom React hooks
├── useGeolocation.ts  # Browser geolocation
└── useOracle.ts       # Oracle consultation
```

## Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `GOOGLE_MAPS_API_KEY` | Google Maps API key | Yes | - |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Public Google Maps API key | Yes | - |
| `BEDROCK_AGENT_ID` | AWS Bedrock Agent ID | Yes* | - |
| `BEDROCK_AGENT_ALIAS_ID` | Bedrock Agent Alias | Yes* | - |
| `AWS_REGION` | AWS region | Yes* | us-east-1 |
| `AWS_ACCESS_KEY_ID` | AWS access key | No** | - |
| `AWS_SECRET_ACCESS_KEY` | AWS secret key | No** | - |
| `NODE_ENV` | Environment mode | No | development |
| `NEXT_PUBLIC_BASE_URL` | App base URL | No | http://localhost:3000 |

*Required for Oracle functionality  
**Required if not using IAM roles or AWS CLI profiles

## Features in Detail

### Geolocation
- Automatic location detection
- Fallback UI for denied permissions
- Manual location entry option

### Map View
- Custom sepia-toned tiles for fantasy aesthetic
- Custom ring/shield markers for venues
- Click markers to view venue details

### List View
- Sortable by "Wisdom" (relevance), "Distance", or "Glory" (ratings)
- Infinite scroll with venue cards
- Touch-friendly mobile interface

### Oracle (AI Summaries)
- Powered by AWS Bedrock
- Analyzes last 10 reviews per venue
- Provides atmosphere, recommended dishes, and warnings
- Bilingual support (English/Turkish)

### Internationalization
- English and Turkish support
- Persistent language preference
- Context-aware translations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

This project is licensed under the MIT License.

## Deployment

### Vercel (Recommended)

1. Connect your repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms

Ensure your deployment platform supports:
- Node.js 18+
- Environment variables
- AWS SDK authentication

## Troubleshooting

### Oracle Not Working
1. **Run the test script**: `node scripts/test-oracle.js`
2. **Check AWS credentials**: `aws sts get-caller-identity`
3. **Verify environment variables**: Ensure `BEDROCK_AGENT_ID`, `BEDROCK_AGENT_ALIAS_ID`, and `AWS_REGION` are set
4. **Check Bedrock permissions**: Your AWS user/role needs `bedrock:InvokeAgent` permission
5. **Verify agent status**: Agent should be in "Prepared" status in AWS console

### Venues Not Loading
1. **Check Google Maps API key**: Ensure `GOOGLE_MAPS_API_KEY` is valid and has Places API enabled
2. **Verify API quotas**: Check Google Cloud Console for API usage limits
3. **Check browser console**: Look for API errors or CORS issues
4. **Test geolocation**: Ensure location services are enabled

### Location Not Detected
- Enable location services in browser
- Check HTTPS requirement for geolocation API
- Verify fallback UI appears for denied permissions

### Map Not Loading
- Check internet connection
- Verify Leaflet dependencies are installed
- Ensure map container has proper dimensions

For detailed AWS setup troubleshooting, see [AWS_SETUP.md](AWS_SETUP.md).
