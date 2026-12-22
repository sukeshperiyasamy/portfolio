---
title: "ADC PrepEase: Exam Preparation Platform"
slug: "adc-exam-prep"
category: ["Apps and Web"]
summary: "A learning and examination platform for dental graduates preparing for the Australian Dental Council written exam, with web portals, a Windows desktop app, timed exams and role-based administration."
role: "Full-stack developer and platform architect (December 2026 to present)."
status: "Live site, in active development"
stack: ["Next.js", "React", "TypeScript", "Node.js", "Fastify", "PostgreSQL (Supabase)", "Tauri 2", "Rust", "Better Auth", "Razorpay", "Cloudflare", "Docker", "GitHub Actions", "Playwright"]
links:
  live: "https://adcprepease.in"
featured: true
cover: "assets/projects/adc-exam-prep/home.png"
screenshots:
  - src: "assets/projects/adc-exam-prep/home.png"
    alt: "ADC Prep Ease home page with an example of a timed mock exam and report"
    caption: "Home page of the live site, with an example of the exam screen."
    width: 1600
    height: 1000
  - src: "assets/projects/adc-exam-prep/features.png"
    alt: "Features page listing clinical scenarios, timed mocks, explanations and feedback"
    caption: "Features page of the live site."
    width: 1600
    height: 1000
---

## What I built
- Student and administrator portals with Next.js, React, TypeScript and Node.js.
- A timed examination system with scenario-based assessments, automatic answer saving, session recovery, automatic submission, performance reports and competency-based grading.
- A lightweight Windows desktop app with Tauri 2, Rust and React, with device-bound sign-in, TPM-backed cryptographic keys and content protection.
- Membership management, discount and account-bound coupon logic, and group-based purchases.
- Razorpay payments with server-side verification and idempotent fulfilment that activates memberships automatically. These are developed and implemented; they are not yet commercially launched.
- Signed over-the-air app updates with versioned releases and a secure installer. These are implemented, with production acceptance testing still to come.
- Privacy-focused analytics with PostHog, shown only after the user consents.

## Security
Email OTP sign-in, role-based access control, PostgreSQL row-level security, session management and API rate limiting.

## Infrastructure and testing
Cloud deployment on Cloudflare Workers, Render, Vercel and Supabase, with custom domains and HTTPS. CI/CD with GitHub Actions and Docker, database migrations, backup and recovery procedures, and automated tests with Playwright.

## How I measured it
In a load test with 100 concurrent simulated students, all 100 exam submissions succeeded, after optimisation cut errors from 572 to 0. The platform has 560 assessment questions and 57 database tables, and the Windows installer is about 2 MB.

## Honest notes
The load-test figures come from simulated students, not real exam traffic.
