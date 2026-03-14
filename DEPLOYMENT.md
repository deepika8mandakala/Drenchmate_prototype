# DRENCHMATE – Deployment Guide

## Vercel (recommended for frontend)

1. **Push to GitHub**  
   Ensure your project is in a Git repository and pushed to GitHub.

2. **Import on Vercel**  
   - Go to [vercel.com](https://vercel.com) → New Project → Import your repo.  
   - Framework: **Next.js** (auto-detected).  
   - Root Directory: `.` (or your app root).  
   - Build Command: `npm run build`  
   - Output Directory: (leave default)  
   - Install Command: `npm install` (add `--legacy-peer-deps` if you use it locally).

3. **Environment variables**  
   For the demo, no env vars are required. If you add Supabase later, set:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

4. **Deploy**  
   Click Deploy. Vercel will build and host the Next.js app.  
   Optional: add a custom domain in Project Settings → Domains.

---

## Docker (full stack locally)

### Prerequisites
- Docker and Docker Compose installed.

### Build and run

```bash
# From project root
docker-compose up --build
```

- **Next.js app**: http://localhost:3000  
- **Python AI API**: http://localhost:8000  
  - Docs: http://localhost:8000/docs  
  - Health: http://localhost:8000/health  

### Run only the Next.js app in Docker

```bash
docker build -t drenchmate-web .
docker run -p 3000:3000 drenchmate-web
```

---

## Python AI API (optional microservice)

The Next.js app includes built-in API routes (`/api/soaking`, `/api/pairing`, `/api/health`) that replicate the AI logic. The Python FastAPI service is optional for a separate AI deployment.

### Run locally

```bash
cd services/ai-api
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

- API docs: http://localhost:8000/docs  
- To call from Next.js, set `NEXT_PUBLIC_AI_API_URL=http://localhost:8000` and use it in API client calls (current app uses in-app logic).

---

## Database (Supabase / PostgreSQL)

1. Create a project at [supabase.com](https://supabase.com).
2. In SQL Editor, run the schema: copy contents of `database/schema.sql` and execute.
3. (Optional) Seed full seed data from `src/data/seeds.ts` via a script or Supabase dashboard.
4. Add env vars to Vercel (or `.env.local`):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

The current prototype uses in-memory data in the Next.js app; connecting to Supabase is a follow-up step.

---

## Quick local development

```bash
npm install --legacy-peer-deps
npm run dev
```

Open http://localhost:3000.  
Use **Demo the Product** to run the device simulator, AI calculator, seed pairing, and health recommendations.
