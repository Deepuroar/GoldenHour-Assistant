# GoldenHour Assistant — 8-Step Judge Demo Script

Use this click-through script to demonstrate the full user journey and all 8 micro-interactions in ~60 seconds.

1. **Landing Screen & Simulation Notice (`/`)**
   - Point out the persistent **`SIMULATION — NO REAL DATA`** badge at the top of the screen and the clear "What this assistant does / does NOT do" cards.
   - Hover or focus the **Start Demo →** CTA to show the **Magnetic Button** micro-interaction (subtle 5% scale + 1–2px label shift).

2. **Load a Fictional Scenario (`/` → `/wizard/step-1`)**
   - Click scenario card **S2: Card charged after a phishing link**.
   - Observe the **Skeleton Loader** shimmer (~600ms) while fictional demo data populates, then lands on Step 1.

3. **Step 1 & Step 2 — Guided Context & Sensitive-Pattern Masking (`/wizard/step-1`, `/wizard/step-2`)**
   - Show the plain-language "Why this matters in the first hour" helper box and linear progress bar in `StepIndicator`.
   - Type a 16-digit card-like pattern into the optional note field to demonstrate automatic masking (`[MASKED-CARD]`)—no sensitive numbers are ever stored.
   - Click the **Voice note (stub)** button to show the offline voice-input simulation.
   - Click **Next: Where it happened →** to advance to Step 2, then **Next: Evidence available →** to Step 3.

4. **Golden-Hour Checklist Side Panel (Steps 1–5)**
   - In the right-hand **Golden-Hour Checklist**, switch between **`0–1h`**, **`1–4h`**, and **`4–24h`** using mouse or Left/Right arrow keys to show the **Tab Pill Glide** indicator.
   - Click the search icon in the checklist header to show **Search Expand**; type `helpline` to filter across all windows, then press `Esc` to collapse.

5. **Step 3 — Evidence Toggles (`/wizard/step-3`)**
   - Toggle **"Do you have a screenshot of the receipt or alert?"** and **"Do you have the SMS, email, or call log?"** using the **Knob Slider (Toggle)** (`role="switch"`).

6. **Step 4 & Step 5 — Actions Tried & Summary Generation (`/wizard/step-4`, `/wizard/step-5`)**
   - Advance through Step 4 (checkbox list) to Step 5.
   - Click **Generate summary** to trigger the **Button-to-Progress** micro-interaction (morphs into a progress bar, then `Done ✓`).
   - Switch between **Plain text** and **Markdown** with **Tab Pill Glide**, then click **Copy summary** (triggers `aria-live` **Toast**) and **Download .md**.

7. **Header Scenario Switcher & One-Click Demo Mode (Header)**
   - Open **Scenario: S2** in the header to show the **Origin-Aware Menu** expanding from the trigger (`Esc` or outside click closes it).
   - Toggle **Demo mode** (**Knob Slider**) in the header to demonstrate one-click completion of all steps.

8. **Safe Next Steps & Hold-to-Confirm Reset (`/next-steps`)**
   - Navigate to **Safe Next Steps**, filter prevention tips using **Search Expand**, and hold **Hold 2s to clear all saved data** (pointer or `Space`/`Enter`) to show the **Hold to Confirm** micro-interaction.
