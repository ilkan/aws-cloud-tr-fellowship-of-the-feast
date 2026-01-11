# Technology Stack

## Frontend Framework
- **Next.js 14** with App Router and TypeScript
- **React** functional components with hooks
- **Tailwind CSS** for styling with custom LOTR theme variables

## Key Libraries
- **react-leaflet + leaflet** - Interactive maps with custom sepia tile styling
- **framer-motion** - Animations and transitions
- **lucide-react** - Icon library
- **@aws-sdk/client-bedrock-agent-runtime** - AWS Bedrock integration

## Backend & Services
- **Next.js Server Actions** - Backend API layer
- **AWS Bedrock Agent Runtime** - AI-powered review summarization

## Design System
- **Fonts**: Cinzel (headers), Inter/Lato (body text)
- **Color Palette**:
  - Parchment: #F5E6C8
  - Forest Green: #2F3E2F
  - Forged Iron: #1A1A1A
  - Ring Gold: #D4AF37

## Testing
- **Vitest** + **React Testing Library** for unit tests
- **fast-check** for property-based testing
- Coverage targets: 90%+ utilities, 85%+ contexts, 80%+ components, 75%+ server actions

## Common Commands

```bash
# Development
npm run dev              # Start development server
npm run build           # Production build
npm run start           # Start production server

# Testing
npm run test            # Run unit tests
npm run test:property   # Run property-based tests
npm run test:coverage   # Generate coverage report

# Project Setup (initial)
npx create-next-app@14  # Initialize project with App Router
npm install framer-motion lucide-react react-leaflet leaflet @aws-sdk/client-bedrock-agent-runtime
```

## Environment Variables
- `AWS_BEDROCK_AGENT_ID` - Bedrock agent identifier
- `AWS_BEDROCK_AGENT_ALIAS` - Bedrock agent alias
- `AWS_REGION` - AWS region for Bedrock service