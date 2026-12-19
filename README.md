# GoldenHour Assistant

**Challenge ID:** FIN04 — Guided Golden-Hour Fraud Reporting Assistant (DECODEP HACKDAY 2.0)  
**Domain:** FinTech for Social Good  
**One-line pitch:** A guided assistant that helps first-time digital payment users organise fraud details in the critical first hour and produce a clean, copy-ready report for official channels.


**Ppt:** https://docs.google.com/presentation/d/1H_DP8bLQhuXTKG-TNcGpqx3SbmBvP9Fe/edit?usp=sharing&ouid=105708458637024142287&rtpof=true&sd=true


**LIVE project:** https://deepuroar.github.io/GoldenHour-Assistant/


---

## Problem Solved

When a first-time digital payment user experiences a suspected scam or mistaken transfer, panic and unfamiliar jargon make it hard to know what to do in the first 60 minutes. Support teams ask for structured details (incident type, timeline, channel, reference ID, actions already taken), but users often lose track of what matters or accidentally share sensitive credentials in notes.

GoldenHour Assistant gives users a calm, step-by-step workspace to organise non-sensitive facts, follow a time-boxed checklist, and copy a clean summary for official support channels.

---

## Simulation & Ethics

> **SIMULATION — NO REAL DATA**
>
> 1. **Simulation Only:** Every screen displays a persistent `SIMULATION — NO REAL DATA` badge.
> 2. **No Brand Imitation:** Uses a generic, obviously fictional brand style (`GoldenHour Assistant` / `DemoPay`). Never imitates any real bank, UPI app, or payment interface.
> 3. **No Real Credentials or Personal Data:** No real OTPs, PINs, card numbers, or personal data are collected or stored. All scenarios use fictional data (`DemoUser A`, `DEMO-REF-0001`, amount bands). Any sensitive-looking digit runs typed by a user are automatically masked in the UI.
> 4. **No Automated Filing or Recovery Promises:** The app **does not** file reports, contact authorities, or promise recovery. It uses clear language such as *"prepare your summary"* and *"here are official channels to check"*.

---

## Features

- **Landing Screen:** Plain-language overview of what the assistant does and does not do, plus a `Start Demo` CTA.
- **Scenario Selector (`S1`, `S2`, `S3`):** Three fictional scenarios (wrong-recipient transfer, phishing-link card charge, fake customer-care call) that auto-fill demo data.
- **5-Step Guided Wizard:**
  1. *What happened?* (incident type, time window, rough amount band, optional note + voice-input stub)
  2. *Where?* (mock app/channel, device)
  3. *What do you already have?* (mock reference ID, screenshot & message toggles)
  4. *What have you already tried?* (checkbox list)
  5. *Review & generate summary* (Button-to-Progress + copy-ready summary)
- **Golden-Hour Checklist:** Time-boxed side panel (`0–1h`, `1–4h`, `4–24h`) with search filtering and generic official-channel placeholders.
- **Summary Generator:** Plain-text and Markdown outputs with `Copy summary` (toast confirmation) and `Download .md`.
- **Safe Next Steps:** Searchable fraud-prevention guidance and localStorage reset.
- **One-Click Demo Mode:** Header toggle that completes all steps with the loaded scenario.
- **Offline & Accessible:** Runs offline after `npm install`, uses `localStorage` only, 44px+ touch targets, keyboard navigation, and full `prefers-reduced-motion` support.

---

## Micro-Interactions (`src/components/ui/`)

1. **Knob Slider (`KnobToggle.jsx`):** `<button role="switch">` for Header Demo mode and Step 3 evidence toggles.
2. **Hold to Confirm (`HoldToConfirmButton.jsx`):** 2-second pointer or keyboard (`Space`/`Enter`) hold with `aria-live` announcements for clearing saved data.
3. **Magnetic Button (`MagneticButton.jsx`):** Subtle 5% scale and 1–2px label shift on hover/focus for primary CTAs.
4. **Tab Pill Glide (`PillTabs.jsx`):** `role="tablist"` with arrow-key navigation and sliding indicator for Checklist windows and Summary format.
5. **Skeleton Loader (`Skeleton.jsx`):** Shimmer placeholder (~600ms, 0ms under reduced motion) for scenario loading, checklist first render, and summary generation.
6. **Button-to-Progress (`ProgressButton.jsx`):** Morphs into a progress bar and `Done ✓` state on Step 5.
7. **Origin-Aware Menu (`OriginMenu.jsx`):** Dropdown expanding from trigger (`transform-origin`) for header scenario switching (`S1`/`S2`/`S3`/Reset).
8. **Search Expand (`SearchExpand.jsx`):** Expanding search input for filtering checklist items and prevention tips (`Esc` or blur-when-empty collapses).

---

## Tech Stack

- React 18 + Vite
- React Router v6
- Plain CSS (`src/styles/global.css`, single stylesheet, no Tailwind or UI library)
- Browser `localStorage` only (no backend, no database, no external API calls)

---

## Setup

**Prerequisites:** Node.js 18+ (LTS recommended) and npm.

```bash
cd GoldenHour-Assistant
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

---

## How to Demo in 60 Seconds

1. Open the app at `http://localhost:5173` and point out the `SIMULATION — NO REAL DATA` badge.
2. Click **S2: Card charged after a phishing link** to auto-fill fictional data.
3. Step through Steps 1–4 (or toggle **Demo mode** in the header to jump straight to Step 5).
4. Click **Generate summary**, switch between **Plain text** and **Markdown**, and click **Copy summary**.
5. Visit **Safe Next Steps**, filter prevention tips, and test the **Hold 2s to clear all saved data** button.

See [docs/demo-script.md](docs/demo-script.md) for the full 8-step judge walkthrough.

---

## Screenshots

| Screen | Preview |
| --- | --- |
| Landing & Scenario Selector | `![Landing Screen](docs/screenshots/landing.png)` |
| Guided Wizard & Checklist | `![Wizard Screen](docs/screenshots/wizard.png)` |
| Copy-Ready Summary | `![Summary Screen](docs/screenshots/summary.png)` |
| Safe Next Steps | `![Safe Next Steps](docs/screenshots/next-steps.png)` |
