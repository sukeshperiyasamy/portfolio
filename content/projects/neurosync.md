---
title: "NeuroSync: EMG-Based Real-Time Control"
slug: "neurosync"
category: ["Hardware", "Research"]
summary: "A real-time muscle-signal (EMG) pipeline that turns muscle activations into controls for a VR football game in Unity, with potential for rehabilitation and assistive use."
role: "Built the acquisition pipeline, calibration and Arduino-to-Unity connection, as part of a team."
status: "Working prototype"
stack: ["Arduino Uno", "BioAmp EXG Pill", "Unity 3D", "Python", "Signal processing"]
links:
  github: "TODO: add a link if you have a repository"
featured: false
cover: "assets/projects/neurosync/team.jpg"
screenshots:
  - src: "assets/projects/neurosync/team.jpg"
    alt: "Three team members beside a laptop running the game, one holding a VR headset"
    caption: "Our team at the hackathon, IIT Jodhpur, March 2026."
    width: 1200
    height: 900
  - src: "assets/projects/neurosync/electrodes.jpg"
    alt: "A person with EMG electrodes on the hand, arm and leg sits facing a laptop showing the signal data"
    caption: "EMG electrodes and signal capture."
    width: 750
    height: 1000
---

## The project
A team project at the 2nd Neuro-Robotics and BCI Hackathon, IIT Jodhpur (12 to 15 March 2026): a VR football game played with muscle signals. EMG from the right hand, left hand and right leg maps to five actions: forward, backward, turn left, turn right and kick.

## What I built
- A staged signal pipeline: amplification, filtering, envelope detection and peak confirmation across several muscle groups (wrist, fingers and lower limb).
- Auto-calibration and rise-only triggering to reduce false triggers.
- A serial connection that streams the data from the Arduino to Unity for real-time gameplay, enabling controller-free interaction.

## Why it matters
The same chain (sensor, conditioning, calibration, software) is the pattern behind assistive and rehabilitation devices.

## Honest notes
It is aimed at accessible gaming and gamified rehabilitation, and it has not been clinically tested.
