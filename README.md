# StackPilot 🚀

Production-grade AI SaaS starter generator. Generate a complete, deployable SaaS application in seconds.

## Built with the StackPilot Power Stack
*   **Framework:** Next.js 15 (App Router)
*   **Auth:** Clerk
*   **Database:** PostgreSQL + Prisma ORM
*   **AI:** OpenAI (Streaming Chat ready)
*   **Frontend:** Tailwind CSS + Shadcn UI
*   **Infrastructure:** Docker & GitHub Actions

## Usage

```bash
npx create-stackpilot my-awesome-app
```

## What's inside?
- ✅ **Clerk Auth:** Pre-configured sign-in, sign-up, and middleware protection.
- ✅ **AI Chat:** A fully functional streaming chat interface powered by GPT-4.
- ✅ **SaaS Data Model:** Prisma schema designed for Users, Organizations, and Usage tracking.
- ✅ **Dashboard:** Responsive sidebar/navbar layout with user profile management.
- ✅ **DevOps Ready:** Dockerfile and Docker Compose included for local development and deployment.
- ✅ **CI/CD:** GitHub Actions workflow for automated builds and linting.

## Prerequisites
- Node.js 18+
- A Clerk Account (Publishable & Secret Keys)
- An OpenAI API Key
- A PostgreSQL instance (or use the included Docker setup)

## Local Development (CLI)
If you want to contribute to StackPilot:
1. Clone the repo
2. `npm install`
3. `npm run build`
4. `npm link`
5. Run `create-stackpilot` from anywhere!

## License
MIT
