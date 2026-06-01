# Data Engineering Universe

Data Engineering Universe is a full-stack mastery platform for complete data engineering coverage. It includes a Next.js learning cockpit, FastAPI backend, PostgreSQL progress store, Redis cache placeholder, OpenAI-ready tutor, Docker setup, Kubernetes manifests, curriculum seed data, and architecture docs.

## Stack

- Frontend: Next.js, React, TypeScript, Tailwind, shadcn/ui, Recharts, lucide-react
- Backend: FastAPI, SQLAlchemy, Pydantic, OpenAI Python SDK
- Data: PostgreSQL, Redis
- Infra: Docker Compose, Kubernetes manifests

## Local Development

```bash
npm install
npm run dev
```

Frontend runs at `http://localhost:3000`.

Backend:

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Seed demo progress:

```bash
npm run seed
```

## Docker

```bash
docker compose up --build
```

Services:

- Frontend: `http://localhost:3000`
- API: `http://localhost:8000`
- API docs: `http://localhost:8000/docs`
- PostgreSQL: `localhost:5432`
- Redis: `localhost:6379`

## Environment

Copy `.env.example` to `.env` and set `OPENAI_API_KEY` to enable the AI tutor. Without a key, the tutor returns deterministic mastery guidance so the app remains usable offline.

## Main Features

- Complete curriculum across foundations, SQL, Python, modeling, CDC, warehousing, Spark, streaming, open table formats, orchestration, cloud platforms, DevOps, governance, observability, analytics engineering, and AI data engineering.
- Dynamic roadmap based on available study hours per day with no fixed end date.
- Hourly progress tracking through the backend progress event model.
- Skill tree, mastery radar, heatmap, track details, labs, projects, and capstones.
- AI tutor endpoint with OpenAI Responses API integration and offline fallback.
- Docker and Kubernetes deployment setup.

## Useful Commands

```bash
npm run lint
npm run build
python -m compileall backend
```

## Docs

- `docs/architecture.md`
- `docs/content-framework.md`
- `backend/schema.sql`
- `infra/kubernetes/`
