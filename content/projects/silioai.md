---
title: "SILIOAI: Multilingual AI Voice Receptionist"
slug: "silioai"
category: ["AI", "Apps and Web"]
summary: "An AI telephone receptionist that connects real calls to Google Gemini Live through Asterisk and a Python backend, with caller lookup, appointments, callbacks, transcripts and a web dashboard."
role: "Built the platform: telephony integration, backend and dashboard."
status: "Built and tested locally; not cloud-hosted"
stack: ["Google Gemini Live", "Asterisk", "FastAPI", "Python", "SIP/RTP", "AudioSocket", "PJSIP", "Next.js", "React", "TypeScript", "SQLAlchemy", "Alembic", "SQLite"]
links:
  live: "https://silioai-portfolio.netlify.app/"
featured: true
cover: "assets/projects/silioai/overview.png"
screenshots:
  - src: "assets/projects/silioai/overview.png"
    alt: "SILIOAI dashboard overview with today's calls, leads, callbacks and a setup guide"
    caption: "Dashboard overview, running locally on test data."
    width: 1366
    height: 840
  - src: "assets/projects/silioai/contacts.png"
    alt: "SILIOAI contacts screen with search, filters and four sample contacts"
    caption: "Contacts, with fictional sample records."
    width: 1366
    height: 840
---

## What I built
- An AI receptionist that connects real telephone calls to Google Gemini Live through Asterisk (SIP/RTP, AudioSocket) and a Python backend, and handles supervised calls in English, Tamil, Tanglish, Hindi and Hinglish.
- A FastAPI backend and a Next.js dashboard with CRM contact lookup, appointment booking, callback requests, call history, transcripts and lead summaries.
- Controls for caller opt-out, allowlisted outbound testing, consent-based recording, role-based access and separation of test data.

## Problems I solved
- **Greeting delay:** pre-connecting Gemini sessions brought the greeting delay under 1.5 seconds in tested calls. I also added audio pacing and handling for callers who interrupt (barge-in).
- **Telephony faults:** I diagnosed and fixed issues with SIP registration, network routing, firewall rules, call setup and audio delivery.

## How I checked it
197 backend tests, 1 browser end-to-end test, linting, TypeScript checks and a production build of the frontend.

## Honest notes
I built and tested the system locally with a landline. It has handled supervised calls, but it is not yet a cloud-hosted, production-scale service. Cloud deployment is future work.
