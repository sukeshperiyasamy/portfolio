---
title: "IITJ One: Campus App for IIT Jodhpur"
slug: "iitj-one"
category: ["Apps and Web"]
summary: "A campus app for IIT Jodhpur students, live on the Google Play Store and Apple App Store: mess menus, bus schedules with live tracking, notices, push notifications, the academic calendar and a campus directory."
role: "Built and published the app, the API and the admin console."
status: "Live on Google Play and Apple App Store"
stack: ["React Native", "Expo", "Next.js", "TypeScript", "Express", "MongoDB", "Redis", "Socket.IO", "Docker"]
links:
  live: "https://iitjone.in"
  github: "https://github.com/Godevs04/IITJ_One"
featured: true
cover: "assets/projects/iitj-one/cover.jpg"
screenshots:
  - src: "assets/projects/iitj-one/home.jpg"
    alt: "IITJ One home screen with the day's mess menu and services"
    caption: "Home"
    width: 780
    height: 1688
  - src: "assets/projects/iitj-one/bus.jpg"
    alt: "Bus schedule screen listing departures to the city"
    caption: "Bus schedule"
    width: 780
    height: 1688
  - src: "assets/projects/iitj-one/mess.jpg"
    alt: "Mess menu screen with breakfast and lunch items"
    caption: "Mess menu"
    width: 780
    height: 1688
  - src: "assets/projects/iitj-one/calendar.jpg"
    alt: "Academic calendar screen with December 2026 dates"
    caption: "Academic calendar"
    width: 780
    height: 1688
---

## The problem
Daily campus information was scattered across notices, PDFs and chat groups. Students needed one place for mess menus, bus timings, health centre details, Wi-Fi help, notices and the academic calendar.

## What I built
- A React Native (Expo) app for Android and iOS, plus a Next.js admin console (installable as a PWA) where staff manage 20+ content modules with draft-to-publish workflow and version history.
- A TypeScript and Express REST API on MongoDB with Zod validation, ETag caching and Redis-backed rate limiting.
- Push notifications with topic targeting and delivery tracking, and live bus tracking over Socket.IO.
- Offline-first sync: a version manifest tells the app which modules changed, it downloads only those, and shows cached data when there is no network.
- Security: JWT authentication with instant session revocation, role-based access, request IDs and an audit log of who changed what and when.
- Production setup: Docker images, GitHub Actions CI/CD, Prometheus and Grafana monitoring, health checks, backup scripts, a runbook and automated API tests.

## What I learned
Shipping to two app stores, keeping an API reliable, and building features so that two admins editing the same content cannot overwrite each other (optimistic concurrency).

## Notes before publishing
TODO: add real numbers if you have them (downloads, active students, rating). Do not publish numbers you cannot show. The repo is under the Godevs04 account; decide whether to move it to github.com/sukeshperiyasamy.
