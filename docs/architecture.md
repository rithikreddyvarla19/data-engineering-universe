# Data Engineering Universe Architecture

## System Context

Data Engineering Universe is a full-stack mastery platform. The frontend provides the learning cockpit, roadmap, skill tree, charts, projects, and tutor UI. The FastAPI backend owns curriculum APIs, roadmap generation, hourly progress events, auth scaffolding, and the AI tutor.

```mermaid
flowchart LR
  Learner["Learner"] --> Web["Next.js App"]
  Web --> API["FastAPI"]
  API --> Postgres["PostgreSQL"]
  API --> Redis["Redis Cache"]
  API --> OpenAI["OpenAI Responses API"]
  API --> Curriculum["Curriculum JSON"]
```

## Core Domains

- Curriculum: tracks, lessons, labs, projects, capstones, assessment prompts, and mastery dimensions.
- Roadmap engine: converts study hours per day plus progress into a no-fixed-end-date schedule.
- Progress engine: logs every study event by hour, updates lesson progress, and generates summaries.
- Tutor engine: uses OpenAI when configured and deterministic guidance when offline.
- Operations: Docker Compose for local production parity and Kubernetes manifests for scalable deployment.

## Data Model

```mermaid
erDiagram
  users ||--o{ lesson_progress : owns
  users ||--o{ progress_events : emits
  users ||--o{ quiz_attempts : submits

  users {
    varchar id PK
    varchar email
    varchar display_name
    float daily_hours
    timestamp created_at
  }

  lesson_progress {
    varchar id PK
    varchar user_id FK
    varchar lesson_id
    varchar track_id
    float hours_completed
    integer mastery_score
    timestamp last_studied_at
  }

  progress_events {
    varchar id PK
    varchar user_id FK
    varchar track_id
    varchar lesson_id
    varchar event_type
    float hours
    integer score
    text notes
    timestamp created_at
  }

  quiz_attempts {
    varchar id PK
    varchar user_id FK
    varchar lesson_id
    integer score
    text missed_topics
    timestamp created_at
  }
```

## API Design

- `GET /health`: service health.
- `POST /auth/login`: demo user creation and token response.
- `GET /curriculum`: full curriculum payload.
- `GET /curriculum/tracks`: track index.
- `GET /curriculum/tracks/{track_id}`: track detail.
- `GET /curriculum/capstones`: capstone list.
- `POST /roadmap/generate`: adaptive roadmap from hours and progress.
- `POST /progress/events`: hourly study, quiz, lab, or review event.
- `GET /progress/summary/{user_id}`: user progress and generated plan.
- `POST /tutor/ask`: AI tutor response with suggested next topics.
