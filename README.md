# DRENCHMATE – Smart Soaking for a Healthier You

Investor-ready prototype website and AI demo for the DRENCHMATE smart appliance and nutrition system.

## What’s included

- **Next.js 14** frontend with **TailwindCSS**, **Framer Motion**, and **Three.js**
- **AI Seed Soaking Calculator** – select seeds, get optimal soaking times and benefits
- **Smart Seed Pairing Engine** – goal-based combinations (Gut Health, Energy, Skin, Hair, etc.)
- **Device Simulator** – add seeds → choose liquid → set schedule → run → notification
- **3D Product Visualization** – rotating device model (compartments, reservoir, chamber, tray, display)
- **Seed Knowledge Graph** – Indian spices + global superfoods with soaking times and pairings
- **AI Health Recommendation Engine** – daily soaking recipes by goal (Skin, Hair, Gut, Immunity, Energy)
- **Mobile App UI Demo** – Dashboard, Seed library, Schedule, Notifications, Health insights
- **REST API** – `/api/soaking`, `/api/pairing`, `/api/health`
- **Python FastAPI microservice** – optional AI API in `services/ai-api/`
- **PostgreSQL/Supabase schema** – `database/schema.sql`
- **Docker** – `Dockerfile` and `docker-compose.yml` for web + AI service

## Quick start

```bash
npm install --legacy-peer-deps
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use **Demo the Product** to try the full flow.

## Deploy

- **Vercel**: Connect repo → deploy. See [DEPLOYMENT.md](./DEPLOYMENT.md).
- **Docker**: `docker-compose up --build` → app on port 3000, AI API on 8000.

## Design

- **Colors**: Deep green `#1E7A4A`, Cream `#F6F2E9`, Gold `#D4AF37`
- **Fonts**: Inter, Poppins
- **Style**: Minimal, premium, health-tech

---

*DRENCHMATE – One device. AI-optimized soaking.*
