---
title: "VR Pattasu Simulator: Browser-Based VR and Mixed Reality Game"
slug: "vr-pattasu-simulator"
category: ["Apps and Web"]
summary: "A first-person Diwali fireworks simulator in the browser with nine firecracker types and desktop, mobile touch and WebXR controls, including a mixed-reality mode."
role: "Built and deployed the whole project."
status: "Live demo"
stack: ["TypeScript", "React", "Three.js", "React Three Fiber", "WebXR", "Zustand", "Howler.js", "Vite"]
links:
  live: "https://vr-pattasu-simulator.netlify.app/"
  github: "https://github.com/sukeshperiyasamy/vr-pattasu-simulator"
featured: false
cover: "assets/projects/vr-pattasu-simulator/fountain.jpg"
screenshots:
  - src: "assets/projects/vr-pattasu-simulator/fountain.jpg"
    alt: "A lit ground fountain throwing sparks in a courtyard at night, with a warmly lit house behind it"
    caption: "A lit busvanam (ground fountain) in the courtyard."
    width: 1440
    height: 900
  - src: "assets/projects/vr-pattasu-simulator/shop.jpg"
    alt: "A 3D fireworks shop table with labelled boxes, one of them open"
    caption: "The 3D shop, with one box open."
    width: 1440
    height: 900
---

## What I built
- A first-person fireworks simulator with nine interactive firecracker types and a 3D shop where players open boxes, pick up fireworks, and place and ignite them.
- Desktop, mobile touch and WebXR controls that share the same gameplay logic, with two-handed controller interactions, teleportation with a visible landing indicator and a mixed-reality mode for placing virtual fireworks on the tracked floor.
- Synchronized sparks, smoke, falling paper debris, dynamic lighting and spatial audio, including a 120-burst sequence driven by a shared timing schedule.
- 11 automated tests, TypeScript checks, linting and a production build.

## Design note
Desktop, touch and VR controls all feed one gameplay system, so adding mixed reality meant changing the environment and placement rules while reusing the shop, ignition and effects.

## Honest notes
Gameplay was verified in desktop browsers and Quest 3 emulation, not on a physical headset.

## Notes before publishing
Do not say it was tested on a physical headset unless you have done so.
Keep this project off resumes unless a job mentions VR, WebXR, Three.js or 3D.
