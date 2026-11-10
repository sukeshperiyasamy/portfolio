---
title: "ADC Exam Prep: Dental Exam Preparation Platform"
slug: "adc-exam-prep"
category: ["Apps and Web"]
summary: "A web platform for preparing for the Australian Dental Council examination, with timed mock exams, performance analytics, secure payments and an admin console."
role: "Built and deployed the full-stack platform."
status: "Live"
stack: ["Next.js", "TypeScript", "React", "PostgreSQL (Neon)", "Prisma", "NextAuth", "Stripe", "Cashfree", "Vercel"]
links:
  live: "https://adc-exam-prep-app.vercel.app"
  github: "https://github.com/sukeshperiyasamy/ADC-Exam-Prep-App"
featured: false
screenshots: ["assets/projects/adc-exam-prep/01.png"]
---

## What I built
- Timed mock exams with domain-wise performance breakdowns.
- Payments with Stripe and Cashfree: prices are set on the server (the client sends only the bundle ID), webhooks are verified with HMAC signatures and processed idempotently, and access is granted in an atomic database transaction.
- A role-based admin console with audit logging.
- Deployment on Vercel with serverless Neon PostgreSQL and Prisma.

## Notes before publishing
TODO: confirm both payment providers are integrated and whether payments run in live or test mode, and say so. Do not publish price figures or traffic claims unless you can show them.
