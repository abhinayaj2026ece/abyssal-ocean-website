# 🐚 ABYSSAL DEEP — Interactive Marine Exploration & Coastal Conservation Web App

**ABYSSAL DEEP** is a multi-page, dark-themed interactive web application designed to simulate an underwater deep-sea exploration experience while promoting marine biology education and coastal conservation.

---

## 🌊 Project Purpose & Utility
* **Interactive Marine Education:** Helps students and visitors understand how sunlight, temperature, and hydrostatic pressure change across ocean zones (Sunlight, Twilight, and Midnight Abyss).
* **Digital Aquarium & Shell Catalog:** Provides a filterable reference archive of coastal sea shells, reef fish, and bioluminescent deep-sea species.
* **Environmental Awareness:** Encourages plastic-free coastal habits through an interactive Ocean Guardian Pledge Wall.

---

## ✨ Key Features & Front-End Technologies
* **Multi-Page Responsive Architecture:** Built using semantic **HTML5** across 4 connected pages (`index.html`, `creatures.html`, `explore.html`, and `conservation.html`).
* **Immersive Deep-Sea Styling (CSS3):**
  * Custom Google Font pairing (**Cinzel** for display headings + **Plus Jakarta Sans** for clean readability).
  * Multi-stop oceanic gradients, glassmorphism cards (`backdrop-filter`), and `@keyframes` animations for swimming fish, bobbing sea shells, and rising underwater bubbles.
* **Submarine Spotlight Cursor:** Real-time mouse coordinate tracking (`mousemove`) creates an underwater flashlight effect across dark ocean depths.
* **Custom Scalable Vector Graphics (SVG):** Hand-coded vector illustrations for coastal sea shells with bioluminescent drop shadows.
* **Web Audio API Ocean Soundscape:** Synthesizes soothing underwater ambient waves directly in the browser using `AudioContext` and a low-pass `BiquadFilterNode`—requiring zero external audio files.
* **Live Depth Telemetry Simulator:** Interactive range slider (`0m` to `4,000m`) that dynamically calculates water temperature (`°C`), pressure (`ATM`), and shifts background ocean lighting.
* **Client-Side Data Persistence (`localStorage`):** Saves and displays user-submitted conservation pledges even after refreshing the page.

---

## 📂 Project Structure
```text
abyssal-ocean/
├── index.html          # Landing page, submarine spotlight & ocean layers overview
├── creatures.html      # Filterable archive of SVG shells, fish & bioluminescent life
├── explore.html        # Interactive dive depth, pressure & temperature simulator
├── conservation.html   # Ocean Guardian pledge form & live localStorage wall
├── style.css           # Shared deep-sea theme, animations & responsive layouts
└── script.js           # Web Audio waves, cursor spotlight, filters & sonar logic
