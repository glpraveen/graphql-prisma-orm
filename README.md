# GraphQL API with Apollo Server + Prisma ORM

A fully typed **GraphQL API** for managing car records, built with **Apollo Server 5**, **Prisma ORM**, and **PostgreSQL**. The project demonstrates a clean three-layer architecture: GraphQL resolvers → service layer → Prisma database client.

---

## Tech Stack

| Layer | Technology |
|---|---|
| GraphQL server | Apollo Server 5 (standalone) |
| Language | TypeScript (strict mode) |
| ORM | Prisma 5 |
| Database | PostgreSQL |
| Runtime | Node.js |

---

## Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- A running **PostgreSQL** instance (local or Docker)

> **PostgreSQL setup**: 

Refer to PostgresSQL_DockerInstak.md on A step-by-step guide to running a lightweight PostgreSQL 16.2-alpine container alongside pgAdmin 4 on Docker Desktop for Mac.

---

## Project Structure

```
graphql-prisma-orm/
├── src/
│   ├── server.ts               # Apollo Server entry point
│   ├── data/
│   │   └── schema.ts           # GraphQL type definitions (SDL)
│   ├── lib/
│   │   └── prisma.ts           # PrismaClient singleton
│   ├── resolvers/
│   │   └── carResolvers.ts     # Thin resolver layer (delegates to services)
│   └── services/
│       └── carService.ts       # Business logic + all DB queries
├── scripts/
│   └── initDb.ts               # DB connectivity check script
├── prisma/
│   └── schema.prisma           # Prisma data model (source of truth)
├── .env.example                # Environment variable template
├── tsconfig.json
└── package.json
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/glpraveen/graphql-prisma-orm.git
github URL: https://github.com/glpraveen/graphql-prisma-orm.git

cd graphql-prisma-orm
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example env file and fill in your PostgreSQL connection details:

```bash
cp .env.example .env
```

Edit `.env`:

```env
# Format: postgresql://USER:PASSWORD@HOST:PORT/DATABASE
DATABASE_URL="postgresql://your_user:your_password@localhost:5432/your_db"

SERVER_PORT=4001
```

### 4. Generate the Prisma client

Prisma generates a type-safe database client from `prisma/schema.prisma`. Run this once after cloning (and again any time you change the schema):

```bash
npm run db:generate
# or equivalently
npx prisma generate
```

This reads `prisma/schema.prisma` and generates TypeScript types + the client into `node_modules/@prisma/client`. **No generated files are committed to the repo**, so this step is required on every fresh clone — skipping it causes `Cannot find module '@prisma/client'` errors.


### 5. (Optional) Verify the database connection

```bash
npm run db:init
```

This runs a simple connectivity check and confirms the `cars` table exists. Expected output:

```
Connected to database. Cars in table: 0
Database is ready.
```

### 7. Start the development server

```bash
npm run dev
```

The API will be available at: `http://localhost:4001/`

Apollo Sandbox (interactive GraphQL IDE) opens automatically in the browser.

---

## Available Scripts

| Script | Command | Description |
|---|---|---|
| `dev` | `nodemon ... ts-node src/server.ts` | Start server with hot reload |
| `build` | `tsc` | Compile TypeScript to `dist/` |
| `start` | `node dist/server.js` | Run compiled output (production) |
| `db:generate` | `prisma generate` | Re-generate Prisma client after schema changes |
| `db:init` | `ts-node scripts/initDb.ts` | Verify DB connection and table existence |

---

## How the Prisma Schema Works

**File**: `prisma/schema.prisma`



**Workflow for schema changes:**

```
Edit schema.prisma
       ↓
npm run db:generate  ← regenerates the TypeScript client
```

## Troubleshooting

| Problem | Fix |
|---|---|
| `Error: Cannot find module '@prisma/client'` | Run `npm run db:generate` |
| `P1001: Can't reach database server` | Check `DATABASE_URL` in `.env` and confirm Postgres is running |
| `P2021: Table does not exist` | Run `npm run db:push` or `npm run db:migrate` |
| `relation "my_test.cars" does not exist` | The `my_test` schema hasn't been created yet — run `npm run db:push` |
| Port already in use | Change `SERVER_PORT` in `.env` |
