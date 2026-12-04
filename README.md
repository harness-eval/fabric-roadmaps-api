# fabric-roadmaps-api

NestJS API for Fabric Roadmaps (US-101: SSO stand-in, session, person profile).

**Ownership:** API, auth, Prisma/PostgreSQL data access, and the developer stand-in IdP. The Next.js UI lives in `fabric-roadmaps-web`.

**Spanning ADRs:** Application-stack and cross-repo decisions live in the `eval-golden` workspace under `application-fabric-learnmap/docs/adr/` (see ADR 0001).

## Local development

```bash
cp .env.example .env
docker compose up -d postgres
npm install
npx prisma migrate deploy
npm run start:dev
```

Health check: `GET /health`. OpenAPI UI: `GET /docs`.

### Stand-in SSO flow (local)

1. Start Postgres + API (above) with `STAND_IN_IDP_ENABLED=true`.
2. Start `fabric-roadmaps-web` against `NEXT_PUBLIC_API_BASE_URL=http://localhost:3001`.
3. Open the web app → **Sign in with SSO** → choose a persona on `/stand-in` (or Cancel / Fail) → land on Browse.
