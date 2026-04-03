# 🛡️ SafeSignal — AI-Powered Women's Safety App

> *Stay Safe. No Button Required.*

> [!WARNING]
> **Disclaimer — Prototype Only**
> This repository contains a **web-based interactive prototype** built solely to demonstrate the concept, UI, and core features of SafeSignal. It is **not** the final product.
> The real SafeSignal application is a **native Android mobile app**, currently under active development. All AI inference, speech processing, live location sharing, and contact alerting shown here are **simulated for demonstration purposes** only and do not represent a functional safety system.
> **Do not rely on this prototype in any real emergency situation.**

SafeSignal is an AI-powered women's safety application that detects danger through **natural conversation** — without requiring any manual panic action. In real-world emergencies, users often cannot access safety apps or press buttons due to fear or physical restriction. SafeSignal addresses this gap by enabling users to initiate a **fake call with an AI assistant**, while the system intelligently monitors for distress in the background.

---

## 🧠 How It Works

1. The user initiates a **fake phone call** (e.g., pretends to call "Mom")
2. While the call appears normal to bystanders, SafeSignal's AI engine analyzes the conversation in real time
3. The system monitors for:
   - **Voice tone & stress levels** (pitch, pace, emotional state)
   - **Predefined code words** embedded naturally in conversation
   - **Unusual pauses** and speech pattern anomalies
4. Based on the detected threat level, the system silently triggers a **tiered alert**

---

## 🚨 3-Tier Alert System

| Tier | Trigger | Action |
|------|---------|--------|
| **Tier 1** | Mild code word / low stress | Sends a silent check-in ping to trusted contacts |
| **Tier 2** | Code word + elevated tone | Notifies all trusted contacts with last known location |
| **Tier 3** | High-risk keyword + high stress | Sends live GPS location + SOS to all contacts and emergency services |

All alerts include a **30-second cancel window** to prevent false alarms.

---

## ✨ Key Features

- 📞 **Fake Call Simulator** — Initiates a convincing phone call UI to mask safety behavior
- 🎙️ **AI Voice Analysis** — Detects stress, fear, and danger from tone, pauses, and context
- 🔑 **Code Word Triggers** — Natural phrases silently trigger tiered alerts (e.g., *"I think I left the stove on"*)
- 📍 **Live Location Sharing** — Real-time GPS sent with Tier 2 & 3 alerts
- 👥 **Trusted Contacts** — Configurable contact list with per-tier alert assignment
- 🔒 **On-Device Privacy** — All AI inference runs locally; no audio leaves the device
- ⛔ **False Alarm Cancel** — One-tap alert cancellation within the countdown window
- 📊 **Dashboard** — Alert history, protection status, and system health overview

---

## 🗂️ Project Structure

```
SafeSignal/
├── index.html      # Main app shell — all screens and UI markup
├── styles.css      # Full design system — tokens, components, animations
├── app.js          # App logic — screen routing, call simulation, AI scenarios
└── README.md       # This file
```

### File Breakdown

| File | Role |
|------|------|
| `index.html` | Contains all 4 screens: Home, Fake Call, Dashboard, Contacts, Settings, and the Emergency Overlay |
| `styles.css` | Dark-first design system using CSS custom properties — orb backgrounds, glassmorphism cards, threat meter, waveform styling |
| `app.js` | Screen router, waveform canvas renderer, threat level animator, scenario engine, emergency flow, contact management, settings toggles |

---

## 🚀 Setup & Running Locally

### Prerequisites

- A modern web browser (Chrome, Edge, Firefox)
- Python 3.x **or** Node.js (for local server)

### Option 1 — Python HTTP Server (Recommended)

```bash
# Navigate to project folder
cd SafeSignal

# Start local server on port 5173
python -m http.server 5173

# Open in browser
# → http://localhost:5173
```

### Option 2 — Node.js `serve`

```bash
# Install serve globally (one-time)
npm install -g serve

# Run from project folder
serve . -p 5173

# Open in browser
# → http://localhost:5173
```

### Option 3 — VS Code Live Server

1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**
3. The app opens automatically in your browser

> ⚠️ **Do not open `index.html` directly via `file://`** — the browser will block certain APIs. Always use a local HTTP server.

---

## 🖥️ App Screens

| Screen | Access | Description |
|--------|--------|-------------|
| **Home** | Default | Landing page with hero text, stats, and feature overview |
| **Fake Call** | "Initiate Fake Call" | Full call UI with live AI monitoring panel and waveform |
| **Dashboard** | "View Dashboard" | Alert history, tier system explainer, live location mock |
| **Contacts** | Nav → Contacts | Manage trusted contacts and code word phrases |
| **Settings** | Nav → Settings | Toggle AI features, location sharing, and model selection |

### 🧪 Demo Scenarios (on Call Screen)

Use the **"Simulate Scenario"** panel at the bottom of the call screen to demo:

| Button | Threat Level | What Happens |
|--------|-------------|--------------|
| **Safe Conversation** | ~8% | Normal signals, teal waveform, no alert |
| **Code Word (Caution)** | ~55% | Amber waveform, code word tags, Tier 2 alert banner |
| **Emergency** | ~92% | Red waveform, SOS tags, full Emergency Overlay fires |

---

## 🎨 Design System

- **Color Palette:** Teal (`#2DD4BF`), Rose (`#F43F5E`), Purple (`#A78BFA`), Amber (`#FBBF24`) on dark base (`#050810`)
- **Typography:** `Space Grotesk` (headings) + `Inter` (body) via Google Fonts
- **Style:** Glassmorphism cards, floating orb backgrounds, animated canvas waveform, micro-animations
- **Responsive:** Mobile-first layout, adapts down to 320px screens

---

## 🔮 Roadmap

- [ ] Real speech-to-text via Web Speech API
- [ ] On-device emotion model integration (TensorFlow.js / ONNX)
- [ ] Firebase / Supabase backend for real contact alerts
- [ ] Android native port (React Native / Flutter)
- [ ] Child protection mode for guardian monitoring
- [ ] Offline-first PWA with service workers

---

## 🤝 Contributing

This is a prototype/demo. To contribute:

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit: `git commit -m 'Add your feature'`
4. Push & open a Pull Request

---

## 📄 License

MIT License — free to use, modify, and distribute.

---

*Built with ❤️ for safety. SafeSignal — because safety shouldn't require a button.*
