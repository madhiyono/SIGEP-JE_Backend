## SIGEP-JE Backend (GraphQL + Express + Prisma)

Backend service for GPdI El‑Shaddai Bangkam (SIGEP‑JE). It exposes a GraphQL API for auth (OTP via email), posts (Pengumuman/Renungan), events, FAQs, church services (Baptis, Penyerahan Anak, Pernikahan, Kematian), finance, inventory, and certificate management. Includes a REST file upload endpoint and serves static files.

This project uses Node.js + Express, Apollo Server v4, Prisma ORM (PostgreSQL), Multer, and Nodemailer.

Quick links:

- GraphQL endpoint (local): http://localhost:4000/graphql
- Open in Apollo Sandbox (landing page is disabled): https://studio.apollographql.com/sandbox?endpoint=http://localhost:4000/graphql

## Tech stack

- Node.js + Express
- Apollo Server v4 (GraphQL)
- Prisma ORM + PostgreSQL
- Multer (file uploads) and static file serving under `/public`
- Nodemailer (Gmail SMTP)
- Bun (optional) or npm for dependency management

## Project structure

- `src/index.js` — Express + Apollo server bootstrap
- `src/graphql/` — schema and resolvers
  - `types/*.graphql` — modular GraphQL type definitions
  - `resolvers/*.js` — resolvers organized by domain
- `src/lib/` — helpers (Prisma client, auth/JWT, upload handler, email sender)
- `public/` — uploaded and generated static assets (images, PDFs)
- `prisma/schema.prisma` — database schema; `prisma/seed.js` — seed data

## Requirements

- Node.js 18+ (recommended)
- PostgreSQL database and connection string
- Email account for SMTP (Gmail supported)
- Bun 1.x (optional) or npm 9+/yarn/pnpm

## Environment variables

Create and configure environment variables for both Prisma and the running server. A sample is provided in `.env.example`.

Required variables:

- `DATABASE_URL` — PostgreSQL connection string
- `PORT` — server port (default 4000 if unset)
- `JWT_TOKEN` — JWT signing secret
- `JWT_TOKEN_EXPIRED` — JWT expiry (e.g., `2h`)
- `CRYPTOTOKEN` — symmetric key for OTP encryption
- `SMTP_USERNAME` — email username (Gmail address)
- `SMTP_PASSWORD` — email password (for Gmail, use an App Password)
- `SMTP_FROM` — default “from” address for emails

Important: The app does not load `.env` automatically in Node. Ensure these variables are set in your environment or process manager before starting the server (Prisma CLI will read `.env` for migrate/seed).

## Installation

You can use either Bun or npm. Examples below use Windows PowerShell.

Using Bun:

```powershell
bun install
```

Using npm:

```powershell
npm install
```

## Database setup (Prisma)

Run migrations and optionally seed sample data.

Using Bun (preferred in this repo):

```powershell
# Create/update database schema (dev)
bunx prisma migrate dev

# Apply migrations in production
bunx prisma migrate deploy

# Reset database (skip seed)
bunx prisma migrate reset --skip-seed

# Reset database and run seed
bunx prisma migrate reset
```

Using npm (alternative):

```powershell
# Dev migrate
npx prisma migrate dev

# Deploy migrations
npx prisma migrate deploy

# Reset (skip seed)
npx prisma migrate reset --skip-seed

# Reset and run seed
npx prisma migrate reset
```

Prisma Studio (optional):

```powershell
bunx prisma studio
# or
npx prisma studio
```

## Run the server

Development (with live reload via nodemon):

```powershell
# Ensure environment variables are set in PowerShell or via a .env loader
npm run dev
# or
bun run dev
```

The server starts on `http://localhost:4000` by default.

## API overview

GraphQL endpoint: `POST /graphql`

- Introspection allowed; landing page is disabled. Use Apollo Sandbox link above, Postman, or your client.
- Authentication: send the JWT in the `Authorization` header. This API expects the raw token (no `Bearer ` prefix).

Authentication flow (OTP via email):

1. `register(nama_lengkap, email, jenis_kelamin)` or `login(email)` → email with 6-letter OTP is sent.
2. Client stores the encrypted token returned from `register/login`.
3. `verifyToken(email, token, param)` → returns a JWT and user profile.
4. Include the JWT in `Authorization` for protected mutations (most create/update/delete operations).

Selected domains and capabilities:

- Posts (Pengumuman, Renungan)
- Events and Categories
- FAQs and Groups
- Users and Profiles (detail + pekerjaan)
- Layanan: Baptis, Penyerahan Anak, Pernikahan, Kematian
- Keuangan (Pemasukkan/Pengeluaran)
- Inventaris
- Sertifikat (Baptis, Penyerahan Anak, Pernikahan)

## REST endpoints

- `GET /` — health check (“Hello World!”)
- `POST /upload` — single file upload (field: `file`) with form field `jenis_file`:
  - `Pengumuman` → `public/pengumuman/`
  - `Renungan` → `public/renungan/`
  - `Keuangan` → `public/keuangan/`
  - `Baptis-PasFoto` → `public/baptis/`
  - `PenyerahanAnak-PasFoto`, `PenyerahanAnak-AktaLahir` → `public/penyerahan-anak/`
  - `Sertifikat` → `public/sertifikat/`
  - `Kematian` → `public/kematian/`

Static files are served from `GET /public/...`.

## Scripts

From `package.json`:

- `dev` — start dev server with nodemon
- `migrate-dev` — `bunx prisma migrate dev`
- `migrate-prod` — `bunx prisma migrate deploy`
- `migrate-reset` — reset DB (skip seed)
- `migrate-fresh` — reset DB and run seed

## Notes and tips

- Gmail SMTP: for accounts with 2FA, create an App Password and set it as `SMTP_PASSWORD`.
- File storage: ensure the process has write/delete permissions for `./temp` and `./public/**`.
- Admin seed: the seeder creates an Admin user named “Administrator” with email `admin@example.com` (login via OTP).
- If you prefer loading `.env` at runtime, add `dotenv` and call `require('dotenv').config()` at app startup.

## License

This project is licensed under the MIT License.

Copyright (c) 2025 GPdI El-Shaddai Bangkam & Madhiyono

See the LICENSE file for full license text.
