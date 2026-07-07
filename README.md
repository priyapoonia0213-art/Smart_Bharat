# Smart Bharat – AI-Powered Civic Companion

A GenAI-powered web platform that helps citizens access government services, report public issues, and receive personalized assistance through an intelligent AI companion.

**Note:** This application uses mock AI responses and does not require any external API keys. All AI features work with simulated responses for demonstration purposes.

## ?? Features

### Core AI-Powered Services

1. **AI Civic Companion** - Multilingual chatbot that answers citizen queries about government services, schemes, and procedures in 9+ Indian languages

2. **Smart Issue Reporting** - File neighborhood complaints with AI-powered automatic categorization, urgency detection, and municipal routing

3. **Welfare Scheme Recommender** - Personalized government scheme recommendations based on citizen profile (age, income, occupation, category, state)

4. **Document Advisor & OCR** - Generate document checklists, run simulated OCR verification, and draft official complaint letters using AI

5. **Interactive Civic GIS Map** - Real-time visual map showing reported issues with location pins and status tracking

6. **Officer Portal** - Municipal dashboard for officers to review, prioritize, and update complaint status

### Key Highlights

- **Multilingual Support** - Hindi, Tamil, Telugu, Bengali, Marathi, Gujarati, Kannada, Malayalam, English
- **Dark/Light Mode** - Beautiful theme toggle with Indian tricolor-inspired design system
- **Voice Input/Output** - Speech-to-text and text-to-speech for accessibility
- **Real-time Analytics** - Department load charts, resolution pipeline visualization
- **Receipt Generation** - Download official complaint receipts with QR codes
- **Glassmorphism UI** - Modern, premium design with smooth animations
- **No API Key Required** - All features work with mock AI responses

## ?? Getting Started

### Prerequisites

- Node.js 18+ installed

### Installation

1. Clone the repository:
\\\ash
git clone <your-repo-url>
cd smart-bharat
\\\

2. Install dependencies:
\\\ash
npm install
\\\

3. Run the development server:
\\\ash
npm run dev
\\\

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## ?? Project Structure

\\\
smart-bharat/
+-- src/
¦   +-- app/
¦   ¦   +-- api/          # API routes (chat, documents, issues, schemes)
¦   ¦   +-- companion/    # AI chatbot page
¦   ¦   +-- documents/    # Document advisor & OCR page
¦   ¦   +-- officer/      # Municipal officer portal
¦   ¦   +-- report/       # Issue reporting page
¦   ¦   +-- schemes/      # Scheme recommender page
¦   ¦   +-- layout.tsx    # Root layout with providers
¦   ¦   +-- page.tsx      # Dashboard/home page
¦   ¦   +-- globals.css   # Global styles & theme
¦   +-- components/
¦   ¦   +-- Navbar.tsx            # Navigation bar
¦   ¦   +-- Footer.tsx            # Footer component
¦   ¦   +-- ThemeToggle.tsx      # Dark/light mode toggle
¦   ¦   +-- ThemeContext.tsx     # Theme provider
¦   ¦   +-- GlobalChatbot.tsx     # Floating chatbot widget
¦   +-- utils/
¦       +-- gemini.ts     # Mock AI integration functions
¦       +-- db.ts         # Local database utilities
¦       +-- receipt.ts    # Receipt generation (canvas)
¦       +-- markdown.tsx  # Markdown formatter
+-- data/
¦   +-- db.json          # Local database file
+-- public/              # Static assets
+-- vercel.json          # Vercel deployment config
+-- package.json
\\\

## ?? API Endpoints

### POST /api/chat
AI chat companion for answering citizen queries
- Body: \{ messages: [], language: string }\

### POST /api/documents
Document advisor with three actions:
- \checklist\ - Generate document checklist for services
- \ocr\ - Simulated document verification
- \draft_letter\ - AI-powered official letter drafting

### POST /api/issues
Create and manage civic complaints
- GET: Fetch all issues
- POST: Create new issue with AI analysis
- PATCH: Update issue status or upvote

### POST /api/schemes
Get personalized welfare scheme recommendations
- Body: \{ age, state, annualIncome, occupation, category, specialStatus }\

## ?? Design System

The project uses a custom design system inspired by the Indian tricolor:

- **Saffron (#FF671F)** - Primary accent, CTAs
- **Navy (#06038D)** - Ashoka Chakra blue, headers
- **Green (#046A38)** - Success states, secondary accent
- **Glassmorphism** - Frosted glass cards with blur effects
- **Dark/Light Themes** - Full theme support with smooth transitions

## ?? Deployment

### Vercel Deployment

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com/new)
3. Deploy!

The project includes \ercel.json\ for optimal Vercel configuration.

## ??? Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4 + Custom CSS
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Database**: Local JSON file (can be upgraded to real DB)

## ?? Features Breakdown

### Dashboard (\/\)
- Hero section with CTAs
- Interactive GIS map with issue pins
- Real-time analytics (department load, resolution pipeline)
- Recent complaints feed
- Feature cards for all tools

### AI Companion (\/companion\)
- Multilingual chat interface
- Voice input (speech-to-text)
- Voice output (text-to-speech)
- Quick question suggestions
- Markdown-formatted responses

### Report Issue (\/report\)
- Complaint submission form
- AI-powered categorization
- Urgency detection
- Receipt download with QR code
- Location selection

### Officer Portal (\/officer\)
- Issue list with filters
- Detailed issue view
- Status update workflow
- Timeline of updates
- AI analysis display

### Schemes Recommender (\/schemes\)
- Citizen profile form
- AI-powered scheme matching
- Eligibility rationale
- Document requirements
- Official portal links

### Document Advisor (\/documents\)
- Checklist generator
- OCR verification simulator
- Official letter drafter
- Multiple language support

## ?? Security Notes

- The local database (\data/db.json\) is for demonstration
- For production, integrate a proper database (PostgreSQL, MongoDB, etc.)
- Mock AI responses are used - for production, integrate real AI APIs

## ?? Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## ?? License

This project is open source and available under the MIT License.

## ?? Acknowledgments

- Built for the Smart Bharat challenge
- Design inspired by Indian government digital initiatives
- Icons by Lucide React
