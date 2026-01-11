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
- AWS account with Bedrock access (for Oracle functionality)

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

#### Required for Oracle (AI) Functionality:
- `BEDROCK_AGENT_ID` - Your AWS Bedrock Agent ID
- `BEDROCK_AGENT_ALIAS_ID` - Your Bedrock Agent Alias (usually "TSTALIASID" for testing)
- `AWS_REGION` - AWS region where your Bedrock agent is deployed (e.g., "us-east-1")

#### AWS Authentication:
The app uses AWS SDK which supports multiple authentication methods:
- **IAM Roles** (recommended for production)
- **AWS CLI profiles** (recommended for development)
- **Environment variables** (AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY)

### AWS Bedrock Setup

1. **Create a Bedrock Agent:**
   - Go to AWS Bedrock console
   - Create a new agent with a gastronomical sage persona
   - Note the Agent ID and Alias ID

2. **Configure IAM Permissions:**
   Your AWS credentials need the following permissions:
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Effect": "Allow",
         "Action": [
           "bedrock:InvokeAgent"
         ],
         "Resource": "arn:aws:bedrock:*:*:agent/*"
       }
     ]
   }
   ```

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
- Verify AWS credentials and permissions
- Check Bedrock agent is deployed and accessible
- Ensure correct region configuration

### Location Not Detected
- Enable location services in browser
- Check HTTPS requirement for geolocation API
- Verify fallback UI appears for denied permissions

### Map Not Loading
- Check internet connection
- Verify Leaflet dependencies are installed
- Ensure map container has proper dimensions
