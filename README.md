# Reviu

Physical QR + NFC cards that help businesses collect Google reviews. Each card carries a unique
code (for example `CARD-000001`). The QR code and NFC tag do **not** store the Google review URL —
they point to a short link on this domain: `https://<domain>/c/CARD-000001`.

When the link is opened, the backend looks the card up by code, checks that it is active and has a
review URL, then redirects the customer to the business's Google review page. Because the
destination lives in the database, it can be changed at any time without reprinting the card.

## Tech stack

- **Next.js (App Router)** with TypeScript and Tailwind CSS — deployed on Vercel
- **Neon PostgreSQL** with **Drizzle ORM**
- **Zod** for input validation
- **qrcode** for generating card QR images

## Pages

| Route                    | Who       | What it does                                                        |
| ------------------------ | --------- | ------------------------------------------------------------------- |
| `/`                      | Public    | Landing page                                                        |
| `/c/[code]`              | Customer  | Resolves the card and redirects to its Google review URL             |
| `/activate`              | Business  | Claims a card with its code, token, and destination                  |
| `/login`                 | Admin     | Password sign in                                                    |
| `/dashboard`             | Admin     | Lists cards, filters them, generates new cards                       |
| `/dashboard/cards/[id]`  | Admin     | Edits a destination, disables/enables, creates and downloads the QR  |
| `/api/cards/[id]/qr`     | Admin     | Returns the card QR as a PNG (session protected)                     |

## Project structure

The project is layered by responsibility, not by feature. Each layer has one job and depends only
on the layer below it:

| Path                | Responsibility                                                       |
| ------------------- | -------------------------------------------------------------------- |
| `src/app/`          | Next.js routing: pages, server actions, route handlers                |
| `src/components/`   | UI components                                                        |
| `src/controllers/`  | Request boundary: validate input, call the right service              |
| `src/services/`     | Business logic (card resolution, activation, issuing rules)           |
| `src/repositories/` | All database queries (the only layer that talks to Drizzle)           |
| `src/validators/`   | Zod schemas for input validation                                     |
| `src/interfaces/`   | Shared data contracts between layers                                 |
| `src/db/`           | Database client and Drizzle schema                                   |
| `src/lib/`          | Utilities (card code generation, admin session)                       |
| `src/proxy.ts`      | Optimistic auth redirects (Next 16's renamed middleware)              |

Request flow: `app route → controller → service → repository → database`.

## Flows

**Customer (review)**

`QR / NFC → /c/[code] → controller → service → repository → database → Google review URL → redirect`

An inactive card shows a "not set up yet" notice; a disabled card shows a "no longer in use" notice.

**Activation (business)**

`/activate → validator → controller → service → repository → database → card becomes active`

**Admin**

`/login → signed session cookie → /dashboard → controller → service → repository → database`

## Getting started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Create a Neon database** and copy the connection string.

3. **Configure the environment** — copy `.env.example` to `.env.local` and fill it in:

   - `DATABASE_URL` — the Neon connection string
   - `ADMIN_PASSWORD` — the dashboard password (you choose it)
   - `SESSION_SECRET` — signs the session cookie. Generate one with:

     ```bash
     openssl rand -base64 32
     ```

   - `NEXT_PUBLIC_APP_URL` — the public base URL encoded into QR codes. Falls back to the request
     origin when unset.

   Without `ADMIN_PASSWORD` and `SESSION_SECRET`, the login page renders but sign-in is refused.

4. **Create the table** and seed a few cards to test with:

   ```bash
   npm run db:push
   npm run db:seed
   ```

   The seed prints the generated card codes and activation tokens.

5. **Run the app**

   ```bash
   npm run dev
   ```

   - Generate cards on `/dashboard` (or use the seeded ones).
   - Activate one at `/activate` (code + token printed by the seed).
   - Visiting `/c/<code>` then redirects to its Google review URL.

## Auth model

There is a single admin account. Sign in compares the submitted password against `ADMIN_PASSWORD`
in constant time, then sets an HttpOnly cookie holding an HMAC-SHA256 signed payload with an
expiry. No auth libraries and no user table.

Two layers of protection:

- `src/proxy.ts` does an **optimistic** redirect for `/dashboard` and `/login` by verifying the
  cookie signature. It never touches the database.
- The real check is `requireAdmin()` in `src/lib/auth.ts`, called by every dashboard page, every
  dashboard server action, and the QR route handler. Server actions are reachable by direct POST,
  so they are authorized individually rather than relying on the proxy.

## Available scripts

| Script                | Description                                        |
| --------------------- | -------------------------------------------------- |
| `npm run dev`         | Start the development server                       |
| `npm run build`       | Production build                                   |
| `npm run start`       | Run the production build                           |
| `npm run lint`        | Lint with ESLint                                   |
| `npm run typecheck`   | Generate route types and run `tsc --noEmit`        |
| `npm run db:generate` | Generate SQL migrations from the schema            |
| `npm run db:migrate`  | Apply migrations                                   |
| `npm run db:push`     | Push the schema directly (good for local/dev)      |
| `npm run db:studio`   | Open Drizzle Studio                                |
| `npm run db:seed`     | Insert sample cards (codes `CARD-000001`, …)       |

## Data model

A single `cards` table holds one row per physical card:

| Column              | Type        | Notes                                             |
| ------------------- | ----------- | ------------------------------------------------- |
| `id`                | uuid        | Primary key                                       |
| `code`              | text        | Unique, printed on the card (`CARD-000001`)       |
| `status`            | text        | `inactive`, `active`, or `disabled`               |
| `business_name`     | text        | Set on activation                                 |
| `google_review_url` | text        | Redirect destination, set on activation           |
| `activation_token`  | text        | Required to claim the card                        |
| `qr_created_at`     | timestamptz | When the admin generated the card QR              |
| `created_at`        | timestamptz |                                                   |
| `updated_at`        | timestamptz |                                                   |

The dashboard never receives `activation_token`: the service maps rows to a `CardSummary` DTO.

If the product grows, business data can move into a separate `businesses` table with a one-to-many
relationship to `cards`. Only the repository and service would change.

## QR codes

A card's QR always encodes `<base>/c/<code>`, never the Google review URL. That is what makes the
destination editable: the printed code stays valid even when the review page changes. The admin
generates it once from the dashboard ("Create QR" becomes "View QR") and can download a 1024px PNG.

## Not built yet (by design)

- NFC (NTAG215) writing
- Card ordering, printing, and inventory
- Multiple admin accounts or roles

The `activation_token` exists so that knowing a card code alone is not enough to claim or hijack a
card.
