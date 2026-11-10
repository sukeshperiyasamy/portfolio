---
title: "AI Admin Command Center"
slug: "ai-admin-command-center"
category: ["AI", "Apps and Web"]
summary: "A design for letting admins make changes in plain English safely: the AI picks from approved actions and the backend does the work after a preview and confirmation."
role: "Designed the architecture and safeguards."
status: "Design stage (not built yet)"
stack: ["LLM", "Zod", "Node.js", "TypeScript"]
links: {}
featured: false
screenshots: []
---

## The idea
An admin types a request such as "add a notice that the mess is closed tomorrow 2 to 5 PM and notify all students". The system turns it into a structured action, shows a preview, and runs it only after the admin confirms.

## Design principles
- **The AI suggests, the backend does the work.** The model never touches the database; it only chooses one of 14 approved actions and fills in details, checked against strict schemas.
- **Three confirmation levels:** read-only requests run at once, normal changes need one click, risky actions (delete, send to everyone, change holidays) need a typed confirmation phrase.
- **Safe by design:** no duplicate runs, stale previews are rejected, stored text is never sent to the model (prompt-injection containment), every step is logged in an audit trail, there are rate limits and a kill switch.
- **Provider-agnostic:** a small adapter allows any model provider and a predictable fake model for tests.

## Status
Design stage only. TODO: update this page when a prototype exists.
