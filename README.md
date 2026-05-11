# NearNow 🔍

> **Find local services that are open right now.**

NearNow is an AI-powered hyperlocal discovery platform that connects customers with small local service providers — home bakers, repair experts, tutors, and more — in real time.

Built for India's informal economy where millions of talented local businesses remain digitally invisible.

---

## 🚀 Features

- **Voice/WhatsApp Onboarding** — Businesses onboard in 5 minutes via WhatsApp voice note
- **AI Intent Search** — Natural language search in Hindi, Hinglish, or English
- **Real-Time Availability** — Only shows businesses open right now
- **Hyperlocal Filters** — 1km, 2km, 5km radius discovery
- **Micro Reviews** — Specific trust signals, not generic stars
- **Direct Connect** — No middleman, direct WhatsApp/call

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Backend/DB | Firebase (Firestore + Auth) |
| AI Search | OpenAI API |
| Voice Processing | OpenAI Whisper API |
| WhatsApp | Twilio (Phase 2) |
| Routing | React Router v6 |

---

## 📁 Project Structure

```
nearnow/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components (Landing, Search, Profile...)
│   ├── firebase.ts     # Firebase config
│   ├── App.tsx         # Routes
│   └── main.tsx        # Entry point
├── index.html
├── tailwind.config.js
└── vite.config.ts
```

---

## ⚡ Getting Started

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/nearnow.git
cd nearnow

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Fill in your Firebase + OpenAI keys in .env

# 4. Run dev server
npm run dev
```

---

## 🗓️ Roadmap

- [x] Landing page
- [ ] Business registration (web form)
- [ ] Business profile pages
- [ ] AI-powered search
- [ ] Real-time availability system
- [ ] WhatsApp onboarding integration
- [ ] Reviews system
- [ ] Analytics dashboard

---

## 👨‍💻 Built By

**Nishant** — Co-founder, HyperNest Media · Pune, India

---

## 📄 License

MIT
