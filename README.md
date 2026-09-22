# Reviu

Physical QR + NFC cards that help businesses collect Google reviews. Each card carries a unique
code (for example `CARD-000001`). The QR code and NFC tag do **not** store the Google review URL —
they point to a short link on this domain: `https://<domain>/c/CARD-000001`.

When the link is opened, the backend looks the card up by code, checks that it is active and has a
review URL, then redirects the customer to the business's Google review page. Because the
destination lives in the database, it can be changed at any time without reprinting the card. If a
card has no destination yet, the visitor is sent to the activation form instead of a dead end.

## Tech stack

- **Next.js (App Router)** with TypeScript and Tailwind CSS — deployed on Vercel
- **Neon PostgreSQL** with **Drizzle ORM**
- **Zod** for input validation
- **qrcode** for generating card QR images

## Pages

| Route                    | Who       | What it does                                                        |
| ------------------------ | --------- | ------------------------------------------------------------------- |
| `/`                      | Public    | Landing page                                                        |
| `/c/[code]`              | Customer  | Redirects to the destination, or to `/activate` when none is set      |
| `/find`                  | Public    | Searches live businesses by name and links to their review page      |
| `/activate`              | Business  | Claims a card with its code, token, and destination (`?code=` pre-fill) |
| `/login`                 | Admin     | Password sign in                                                    |
| `/dashboard`             | Admin     | Lists cards by code, filters them, generates new cards                |
| `/dashboard/cards/[id]`  | Admin     | Destination, activation credentials, reset, QR                       |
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

- Destination set → 307 redirect to the Google review URL.
- No destination yet → redirect to `/activate?code=...` with the code already filled in.
- Unknown code → 404. There is no "switched off" state: a card is either live or waiting to be
  activated.

**Activation (business)**

`/activate → validator → controller → service → repository → database → card becomes active`

**Admin**

`/login → signed session cookie → /dashboard → controller → service → repository → database`

Saving a destination on an inactive card activates it immediately, so the admin never has to wait
for the business to run the activation flow.

Resetting a card clears the business name and the destination and puts it back to `inactive`. The
row itself is never deleted, and the code, the QR, and the activation token all survive, so the
printed card stays valid and can be claimed again.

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

   - `APP_URL` — the public base URL encoded into QR codes. Server-only on purpose, since no client
     code needs it and it should not be inlined into the browser bundle. Falls back to the request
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
| `status`            | text        | `inactive` or `active`                            |
| `business_name`     | text        | Set on activation                                 |
| `google_review_url` | text        | Redirect destination, set on activation           |
| `activation_token`  | text        | Required to claim the card                        |
| `qr_created_at`     | timestamptz | When the admin generated the card QR              |
| `created_at`        | timestamptz |                                                   |
| `updated_at`        | timestamptz |                                                   |

The dashboard does read `activation_token`, because the admin is the one who hands it to the
business. It sits behind the admin session, and the service maps rows to a `CardSummary` DTO.

If the product grows, business data can move into a separate `businesses` table with a one-to-many
relationship to `cards`. Only the repository and service would change.

## Activation credentials

`activation_token` is generated when a card row is created, either by `npm run db:seed` or the
dashboard's "Generate cards". `generateActivationToken()` in `src/lib/card-code.ts` draws 12 random
characters from an alphabet with no ambiguous pairs (no `0/O`, no `1/I/L`), so it can be read from a
printed card without mistakes.

It used to be stored but never displayed anywhere, which made self-service activation impossible.
It now appears on `/dashboard/cards/[id]` under "Hand this to the business", with a copy button.
Two ways to activate a card:

1. The business enters the code and token at `/activate`.
2. The admin saves a business name and destination, which activates the card directly.

## Business directory (`/find`)

Type a business name and the page lists matching businesses; clicking one goes through
`/c/<code>`, so the same redirect rules apply. Only **live** cards (active, with a destination)
appear, and results are de-duplicated by name because one business may hold several cards. A
business that is not activated is never listed.

The list currently comes from your own `cards` table. Swapping in a Google Places lookup (so an
admin can search Google and have a review URL filled in automatically) would only need a new
method in `src/repositories/` plus a service call, since the page and controller already treat the
source as an implementation detail.

## Review URLs and Place IDs

The destination field accepts either form:

- A ready-made review URL (for example `https://g.page/r/...`), stored as-is.
- A bare Google Place ID, stored as
  `https://search.google.com/local/writereview?placeid=<PLACE_ID>`.

The rule: anything starting with `http://` or `https://` is kept as a URL, and any other token of
letters, numbers, `-` and `_` (at least 10 characters) is treated as a Place ID and expanded. Place
IDs do **not** all start with `ChIJ`; Google's own examples include `GhIJ…` and long `Eicx…` values,
and there is no documented maximum length, so the check is on the character set rather than a prefix.

Google's [Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id)
is free and needs no API key: search the business, copy the value, and paste it into the dashboard or
the activation form. Storing a Place ID is explicitly allowed; they are exempt from the Maps caching
restrictions. Refreshing one older than 12 months, however, does need the Places API.

Looking a business up by name to get the Place ID automatically would require the Google Places API,
which needs billing enabled on the Cloud project (there is a free monthly quota, but a card is
required). That integration would sit behind a `GOOGLE_PLACES_API_KEY` and only change the
repository and service layers.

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
