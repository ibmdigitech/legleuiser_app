---
name: "LEG Inspect Pro Platform Standard"
description: "Guidelines and domain architecture for building digital inspection and maintenance management SaaS apps for amusement parks."
---

# LEG Inspect Pro Platform Skill

This skill defines standard domain workflows, data models, role capabilities, and design patterns for the LEG Inspect Pro amusement park inspection SaaS.

## 1. Domain Entities
- **Companies**: Multi-tenant organizations owning one or more amusement parks.
- **Amusement Parks**: Theme parks, water parks, indoor FECs, resorts, and tourism facilities.
- **Rides**: Coasters, drop towers, water slides, ferris wheels, flat rides with QR codes & GPS coordinates.
- **Engineers**: Field inspectors carrying out 24-point mobile checklists, taking photos, detecting defects, capturing signatures.
- **Supervisors**: Technical managers who review, approve/reject reports, dispatch work orders, and email client PDF reports.
- **Clients**: Park owners/operators viewing compliance badges, ride safety history, and downloadable PDF certificates.

## 2. Daily Inspection Workflow
1. Engineer login & assigned park selection (or instant QR code scanning).
2. Start inspection & execute 24-point checklist (Weather, Emergency Stop, Safety Lock, Hydraulics, PLC, Sensors, Brakes, Restraints, Belts, Noise, Foundation, Lighting, Fire Extinguisher, Operator Training).
3. Upload photos & trigger AI Defect Detection.
4. Categorize findings by Risk Level (Critical, High, Medium, Low) & recommend corrective actions.
5. Capture Customer & Engineer digital signatures on HTML5 canvas.
6. Submit report -> Store in offline queue if disconnected, or sync immediately.
7. Supervisor approval -> PDF Generation -> Client Delivery.

## 3. UI Aesthetics
- Deep Navy (`#003B73`), Vibrant Teal (`#00A6A6`), Glassmorphism cards, Inter/Outfit typography, micro-interactions, responsive mobile phone device switcher.
