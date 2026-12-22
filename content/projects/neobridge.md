---
title: "NeoBridge: Newborn Temperature Monitoring"
slug: "neobridge"
category: ["Apps and Web", "Hardware", "AI"]
summary: "A system that helps keep preterm and low-birth-weight babies warm at home: an ESP32 temperature band, a mobile app for mothers, health workers and doctors, and a cloud API with clinical alert rules."
role: "Built the software side: the mobile and web app, the API, the ESP32 connectivity and the ESP32 firmware that pairs with the app."
status: "Live demo, Android builds"
stack: ["React Native", "Expo", "TypeScript", "Hono", "PostgreSQL (Neon)", "ESP32", "Vercel"]
links:
  live: "https://neobridge.vercel.app"
  github: "https://github.com/sukeshperiyasamy/NeoBridge"
featured: true
cover: "assets/projects/neobridge/concept.jpg"
screenshots:
  - src: "assets/projects/neobridge/concept.jpg"
    alt: "A baby carrier with a sensor on its strap, a soft wrist sensor, and a phone showing the app in Hindi with a green status"
    caption: "Concept picture of the finished product, not a photo of a real device."
    width: 1280
    height: 936
  - src: "assets/projects/neobridge/prototype.jpg"
    alt: "An ESP32 board wired to temperature sensors and a small battery on white paper"
    caption: "The working sensor prototype: ESP32, temperature sensor, battery and charging module."
    width: 1440
    height: 900
---

## The problem
Babies born early or small need long periods of skin-to-skin (kangaroo) care, and cold stress is easy to miss between health-worker visits at home. Families need simple feedback, and health workers need to know which babies need attention first.

## The device
- An ESP32 sensor on the strap of a skin-to-skin carrier reads skin and room temperature, heart rate and heart-rate variability.
- The device works out the baby's status itself (green, yellow, red or grey), without needing a phone or the internet. A red alert reaches the ASHA health worker within a minute.

## What I built
- A cross-platform app (React Native, Expo, TypeScript) with three role-based views for mothers, ASHA health workers and doctors, in Hindi and English, with text-to-speech for low-literacy users, phone-OTP login, 15-day trend charts and CSV export.
- Classic Bluetooth connectivity between an ESP32 temperature band and the app through a custom native Android module: live readings every 2 seconds, backup on the band's SD card while the phone is away, and offline-first sync that confirms each reading.
- The ESP32 firmware that pairs with the app.
- A REST API (Hono, zod) on Vercel serverless functions with Neon Postgres: role-based access, a rules engine for clinical alerts (hypothermia and hyperthermia thresholds) and a worklist that ranks babies by risk.
- An AI summary layer (LLM-ready, demo mode) that explains the data for each role. The rules engine alone decides alert status, no personal data is sent to the model, output is structured with a rules-based fallback, and results are cached with a usage and cost dashboard.
- A pnpm and Turborepo monorepo with 13 automated API tests and Android release builds.

## A hard bug
The first firmware version rewrote its whole SD-card file on every sync confirmation, which froze the band for about 7 seconds at 10,000 rows. I fixed it by keeping a pointer in the ESP32's NVS storage, so confirmations are instant.

## Design choices
- The AI only explains; fixed rules decide alerts. This keeps the safety-critical decision deterministic and testable.
- Offline-first at both ends: the band works without the phone, and the phone works without the network.

## Honest notes
This is an early prototype, and the alert thresholds still need a calibration study. The AI layer runs in demo mode. The system has been tested with demo accounts only; there are no real-patient users.
