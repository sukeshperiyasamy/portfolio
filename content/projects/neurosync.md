---
title: "NeuroSync: EMG-Based Real-Time Control"
slug: "neurosync"
category: ["Hardware", "Research"]
summary: "A real-time muscle-signal (EMG) pipeline that turns muscle activations into controls for a Unity game, with potential for rehabilitation and assistive use."
role: "Built the acquisition pipeline, calibration and Arduino-to-Unity connection."
status: "Working prototype"
stack: ["Arduino Uno", "BioAmp EXG Pill", "Unity 3D", "Python", "Signal processing"]
links:
  github: "TODO: add a link if you have a repository"
featured: false
screenshots: ["assets/projects/neurosync/01.png"]
---

## What I built
- A staged signal pipeline: amplification, filtering, envelope detection and peak confirmation across several muscle groups (wrist, fingers and lower limb).
- Auto-calibration and rise-only triggering to reduce false triggers.
- A serial connection that streams the data from the Arduino to Unity for real-time gameplay, enabling controller-free interaction.

## Why it matters
The same chain (sensor, conditioning, calibration, software) is the pattern behind assistive and rehabilitation devices.
