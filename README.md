# AI Marketing Agency Platform

An AI-powered platform for running a marketing agency on autopilot. Integrates with your lead generator, handles cold outreach via SMS and email, generates asset previews for prospects, and upon conversion builds/deploys websites, manages Google & Facebook ads, and performs local SEO tasks.

Built for Launch Local 661 (Bakersfield, CA focus).

## Features

### 1. Lead Generator Integration
- Import leads from your existing generator (CSV, API, webhooks)
- Enrich leads with AI (business info, pain points, local competitors)
- Score and qualify leads automatically

### 2. Auto Cold Contact / Responder (SMS + Email)
- Multi-step sequences (email + SMS)
- AI-personalized messaging based on lead data
- Reply detection and auto-response (AI agent)
- Compliance ready (opt-out, TCPA/CAN-SPAM notes)
- Integrations: Twilio, SendGrid, GoHighLevel (recommended backbone)

### 3. AI Asset Preview Agent
- Generates website mockups, ad creative previews, SEO reports for prospects
- Uses image generation + templates
- Sends preview links via outreach

### 4. Paid Customer Autopilot
- **Website Builder & Deploy**: AI generates Next.js/Tailwind site from business brief → auto-deploy to Vercel
- **Google Ads**: Campaign creation, keyword research, optimization (via Google Ads API or agents like AHMEEGO)
- **Facebook/Meta Ads**: Audience targeting, creative generation, budget management
- **Local SEO**: Google Business Profile optimization, citation building, review requests, local content

## Architecture

```
Lead Gen → CRM (contacts) → Outreach Sequences → AI Conversation Agent
                          ↓
                   Asset Preview Agent → Sales Conversion
                          ↓
Paid Client Onboarding → Website Agent → Ads Agents → SEO Agent → Reporting
```

Recommended stack:
- **CRM & Messaging**: GoHighLevel (GHL) - excellent for SMS/email/workflows
- **Automation**: n8n (self-hosted) or GHL workflows
- **AI**: Grok / Claude / GPT for agents
- **Hosting**: Vercel for client websites
- **Ads**: Official APIs + MCP servers or tools like Sprites/Toffu

## Setup

1. Clone and install:
   ```bash
   npm install
   npm run dev
   ```

2. Configure environment variables (`.env.local`):
   ```
   TWILIO_ACCOUNT_SID=
   TWILIO_AUTH_TOKEN=
   TWILIO_PHONE=
   SENDGRID_API_KEY=
   GHL_API_KEY=  # or OAuth
   OPENAI_API_KEY=  # or xAI/Grok
   VERCEL_TOKEN=
   ```

3. Connect your lead generator webhook to `/api/leads`

## Next Steps to Production

- Add authentication (NextAuth / Clerk)
- Database (Supabase / Postgres)
- Full Twilio/SendGrid/GHL integrations
- Real ad account OAuth flows
- Compliance logging
- Client portal

## License

MIT
