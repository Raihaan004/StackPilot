# {{PROJECT_NAME}}

This project was generated with [StackPilot](https://github.com/yourusername/stackpilot).

## Tech Stack

- **Framework:** Next.js 15
- **Auth:** Clerk
- **Database:** PostgreSQL
- **ORM:** Prisma
- **AI:** OpenAI
- **Styling:** Tailwind CSS + Shadcn UI

## Getting Started

### 1. Project Setup

```bash
npm install
```

### 2. Database Setup

Ensure you have a PostgreSQL instance running and update `DATABASE_URL` in `.env`.

```bash
npx prisma db push
```

### 3. Run Development Server

```bash
npm run dev
```

## Docker Setup

```bash
docker compose up
```

## Project Structure

- `app/`: Next.js App Router routes
- `components/`: Shared UI components
- `lib/`: Shared utilities and library clients (OpenAI, Prisma)
- `prisma/`: Database schema and migrations
- `public/`: Static assets
