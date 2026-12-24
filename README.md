# Aristofrank World

**Where Brands Become Legends.**

Aristofrank World is a premium creative agency and artist management platform
focused on building iconic brands through branding, visual identity, media
production, music production, promotions, and talent representation.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Server Components)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Database:** PostgreSQL via Prisma, using the official `@prisma/adapter-pg`
  driver adapter and Prisma's client engine (no native query engine required)
- **Auth:** Email/password with database sessions, email verification, password
  reset, and Google OAuth (PKCE, direct Google endpoints)
- **Email:** Resend
- **Fonts:** Playfair Display (headings), Open Sans (body)
- **Icons:** Google Material Symbols

## Getting Started

1. **Install dependencies**

   ```bash
   pnpm install
   ```

2. **Set up environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Fill in `DATABASE_URL`, `DIRECT_URL`, `NEXT_PUBLIC_SITE_URL`, and the
   Resend/Google credentials you need. See `.env.example` for TLS query
   parameters and the Google redirect URI. Use a least-privilege runtime login
   for `DATABASE_URL` and keep the admin/migration login in `DIRECT_URL` only;
   see **Database roles, RLS & migrations** below. Next.js, `prisma.config.ts`,
   and `prisma/seed.ts` all load `.env.local` automatically.

3. **Set up the demo database**

   For a fresh, empty development database (before hardening the runtime role),
   sync the schema and seed the demo catalogue:

   ```bash
   pnpm db:setup
   ```

   `prisma db push` and `prisma db seed` use `DIRECT_URL`, the admin connection.
   The seed upserts the curated demo content from `prisma/seed-data/` and can be
   re-run safely with `pnpm seed`. `pnpm build` only generates Prisma Client and
   builds Next.js — it never pushes schema changes or seeds data, so deployments
   cannot overwrite existing database content.

   For migration-managed and production environments, apply migrations with
   `pnpm db:deploy`, then run `prisma/sql/database-hardening.sql` and switch
   `DATABASE_URL` to the `app_runtime` role. `pnpm db:migrate` creates a new
   migration when the schema changes.

4. **Start the dev server**

   ```bash
   pnpm dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

In development, when Resend is not configured, verification and reset links are
printed to the server console instead of being emailed.

## Available Scripts

| Script             | Description                                                         |
| ------------------ | ------------------------------------------------------------------- |
| `pnpm dev`         | Start the development server                                        |
| `pnpm build`       | Generate Prisma Client and create a production build (no DB writes) |
| `pnpm start`       | Start the production server                                         |
| `pnpm lint`        | Run ESLint                                                          |
| `pnpm typecheck`   | Generate Next.js route types and run `tsc`                          |
| `pnpm db:generate` | Generate Prisma Client                                              |
| `pnpm db:push`     | Sync `prisma/schema.prisma` to the database without migrations      |
| `pnpm db:setup`    | Push the schema, then run the idempotent demo seed                  |
| `pnpm seed`        | Upsert demo content into an already-synced database                 |
| `pnpm db:migrate`  | Create/apply a migration in development                             |
| `pnpm db:deploy`   | Apply pending migrations (migration-managed environments)           |
| `pnpm db:studio`   | Open Prisma Studio                                                  |

## Database roles, RLS & migrations

The app uses two PostgreSQL connections with different privileges:

- **`DIRECT_URL`** — admin/migration login (`postgres` on Supabase). Used by the
  Prisma CLI, `prisma/seed.ts`, and the hardening SQL. It is never used by the
  running Next.js app.
- **`DATABASE_URL`** — least-privilege `app_runtime` login. Used only by the
  running app; it cannot run DDL, read `_prisma_migrations`, change catalogue
  tables, or read contact inquiries.

`prisma/sql/database-hardening.sql` is idempotent. After applying migrations,
run it with the admin connection:

1. Apply migrations with `pnpm db:deploy` (uses `DIRECT_URL`).
2. Run the hardening SQL as `postgres`:

   ```bash
   psql "$DIRECT_URL" -v ON_ERROR_STOP=1 -f prisma/sql/database-hardening.sql
   ```

   On Supabase you can paste the file into the SQL editor instead. It creates or
   repairs `app_runtime`, enables and forces RLS on every `public` table, revokes
   `PUBLIC`/`anon`/`authenticated` schema, table, sequence, and function access,
   removes their future defaults for objects created by `postgres`, and grants
   `app_runtime` only the per-table permissions and RLS policies each feature
   needs. `service_role` is left privileged by Supabase convention. The SQL never
   contains a password.
3. Set a strong generated password for `app_runtime` without putting it in shell
   history, for example `psql "$DIRECT_URL"`, then `\password app_runtime`.
   PostgreSQL 16+ needs `ADMIN OPTION` on a role before `postgres` can alter it;
   the hardening script sets `createrole_self_grant` so the newly created
   `app_runtime` role is manageable for future rotations.
4. Point `DATABASE_URL` at the runtime login: on Supabase Supavisor use
   `app_runtime.<project-ref>` (the same host as your pooler URL); on a standard
   PostgreSQL server use `app_runtime`. Keep TLS enabled. With `pg` 8.23+,
   `sslmode=require&uselibpqcompat=true` gives libpq-compatible encryption
   without CA verification; `sslmode=verify-full` with the provider CA is
   stronger. Update the hosting provider's secret and restart/redeploy.
5. If the catalogue is empty, run `pnpm seed` (it uses `DIRECT_URL`).

Implementation notes:

- `anon` and `authenticated` have no `USAGE` on `public`, no table/sequence/
  function grants, and no policies. RLS is enabled and forced on all 15 `public`
  tables, including `_prisma_migrations`.
- `app_runtime` is not a member of any database role, owns no objects, and has
  only the grants the app calls: read-only catalogue tables, auth/session/token
  writes, insert-only `ContactInquiry`, and `MusicLike` select/insert/delete.
  `postgres` holds `ADMIN OPTION` on `app_runtime` solely to rotate its password.
- `postgres` cannot modify `supabase_admin`'s default privileges. Those defaults
  only affect objects that `supabase_admin` creates in `public` (normally
  extensions installed there); this project has all extensions in `extensions`
  and no `supabase_admin`-owned objects in `public`. Future Prisma migrations
  run as `postgres`, whose default grants have been revoked. Keep extensions out
  of `public`. Because this app uses Prisma over a direct PostgreSQL connection
  rather than Supabase client libraries, disable the Supabase Data API
  (Dashboard → **Integrations → Data API** → **Overview** → **Enable Data API**
  off; older dashboards: **Project Settings → API**). While it is disabled its
  Settings tab is locked and no automatic-exposure change is needed; if you ever
  re-enable it, first turn off automatic exposure for new tables/entities in
  the Data API settings. If
  `supabase_admin` ever owns a non-extension object in `public`, contact
  Supabase Support. Supabase-managed `auth`, `storage`, and `realtime` schemas
  remain platform-governed and are not used by this app.
- RLS enablement is not automatic for tables added later. After adding a table
  or changing what the app writes, update the hardening SQL and rerun it:
  1. Add the new table and its exact operations to the grants section, and add
     matching `app_runtime` RLS policies (`SELECT`/`INSERT`/`UPDATE`/`DELETE` as
     needed). Existing read-only tables that gain writes need both the extra
     grant and policy too.
  2. Apply migrations first with `pnpm db:deploy`, then rerun
     `psql "$DIRECT_URL" -v ON_ERROR_STOP=1 -f prisma/sql/database-hardening.sql`.
     The script revokes all `app_runtime` grants and recreates only the listed
     ones, so removing a grant or policy is also how access is taken away.
  3. Verify every `public` table has `relrowsecurity` and
     `relforcerowsecurity` true and that `app_runtime` has only the intended
     table privileges. Never grant to `PUBLIC`, `anon`, or `authenticated`, and
     keep `_prisma_migrations` ungranted.
- Never use `pnpm db:push` or `pnpm db:setup` against a hardened production
  database; use migrations (`pnpm db:deploy`) and reseed with `DIRECT_URL` only
  when intended.

## Auth Flow

- `User` stores an optional bcrypt password hash, email-verified timestamp, and
  a per-account login lockout after repeated failures.
- `Session` rows store only SHA-256 hashes of random 256-bit session tokens; the
  raw token lives in an `HttpOnly`, `SameSite=Lax`, `Secure` cookie. Production
  cookies use the `__Host-` prefix.
- `VerificationToken` covers email verification and one-time password resets.
  Tokens are hashed at rest, expire, and are deleted after use.
- Clicking a verification link in the browser that started sign-up completes
  verification. Opening it elsewhere clears any pre-registration password and
  asks the mailbox owner to set a new one.
- Google OAuth uses PKCE and a state cookie. A verified Google email links to an
  existing account or creates a new one.
- Auth actions and OAuth/verification routes use database-backed throttles keyed by
  hashed IP and email values. Sign-in, sign-up, password-reset requests, password-reset
  submissions, resend-verification, Google OAuth, and email verification have
  independent limits.

Appwrite password hashes cannot be exported from Appwrite. Accounts migrated
from the old Appwrite backend must use “Forgot password?” to set a password.

## Project Structure

```
app/
  (home)/                 # Homepage route group
  (protected)/            # Authenticated routes (dashboard, profile)
  sign-in/ sign-up/       # Auth routes
  forgot-password/        # Password reset request
  reset-password/         # One-time password reset form
  check-email/            # Post-signup email verification prompt
  api/auth/google/        # Google OAuth start + callback
  api/auth/verify/        # Email verification link handler
components/
  features/               # Feature-specific components by domain
  ui/                     # Reusable presentational primitives
lib/
  auth/                   # Sessions, tokens, email, OAuth, server actions
  security/               # Plain-text, URL, and constant-time helpers
  validations/            # Zod schemas
  prisma.ts               # Prisma client singleton
  env.ts                  # Server-side environment configuration
prisma/
  schema.prisma           # Auth, content, and inquiry models
  migrations/             # PostgreSQL migrations
  sql/database-hardening.sql  # Idempotent RLS and app_runtime hardening
  seed.ts                 # Idempotent demo content upsert
  seed-data/              # Typed demo artists, music, events, media, videos, services
prisma.config.ts          # Loads .env.local/.env for Prisma CLI and seed
types/                    # Shared TypeScript types
proxy.ts                 # Route protection (public vs protected)
```

## Demo Content & Credits

The seed populates a client-demo dataset: 8 fictional artists, 10 music tracks,
6 testimonials, 7 future events, 9 editorial media links, 6 showcase videos, and
4 service rows. Artist, client, and event names are illustrative. `/services`,
`/about-us`, `/promotions`, and `/creative-design` stay code-managed; the seeded
service rows keep the database aligned for future CMS use.

- Artist and cover photography: [Unsplash](https://unsplash.com/license)
- Demo instrumentals: [SoundHelix](https://www.soundhelix.com/audio-examples)
  examples by T. Schürger
- Showcase videos and thumbnails: [Mixkit](https://mixkit.co/license/#videoFree)
  free stock video license
- Editorial links and headlines: original publishers (Billboard, The Guardian,
  Harvard Business Review, Rolling Stone, OkayAfrica); each card opens the source
  article.

### Music platform links

`Artist` and `Music` rows have optional `spotifyUrl`, `appleMusicUrl`,
`boomplayUrl`, `audiomackUrl`, `youtubeMusicUrl`, `soundcloudUrl`, `deezerUrl`,
and `tidalUrl` columns. When a column holds an `https://` URL, a matching music-app
button is rendered automatically:

- `Artist` links appear on the artist profile card, below the bio.
- `Music` links appear as icon-only buttons on the `/music-production` featured
  production card, after the Play Now and like buttons. On desktop they sit in one
  horizontal row and each button expands from left to right on hover or keyboard
  focus to reveal the platform name; on smaller screens they wrap as icons.

Leave a column `NULL` to hide that platform. The demo seed fills all eight columns
with platform search links for each fictional artist and track; replace them with
real profile or release URLs (for example `https://open.spotify.com/artist/...`)
when available. Invalid or non-HTTPS values are ignored by the UI.

### Latest release & artist spotlight

- `/artist` includes a **Latest Release** section above the roster. By default it
  features the newest track in the catalogue, ordered by `Music.createdAt`
  (newest first, with `id` as a tie-breaker).
- `/artist/[profile]` includes the same **Latest Release** section between the
  profile card and **Songs**, using that artist's newest track. The track remains
  in the Songs list as well.
- Both sections only show tracks released within the last calendar month (one
  month before the current time). Older tracks are left out of **Latest Release**
  but still appear in **Songs**; if nothing qualifies, the section is hidden.
- Set `Artist.isSpotlighted` to `true` on one artist row (for example in
  `pnpm db:studio`) to spotlight that artist: the `/artist` section then features
  their newest release instead of the overall newest track and displays an
  "Artist Spotlight" badge, provided that release is still within the one-month
  window. Otherwise it falls back to the newest recent track. Clear all flags to
  return to the automatic selection. The demo seed spotlights Ayo Adebayo and
  assigns staggered release timestamps relative to the seed run (28 days old down
  to 1 day old) so the demo stays current.
- Both cards reuse the featured music banner, so Play Now, Like, and the music
  platform buttons behave the same as on `/music-production`.

### Music likes

- Liking requires a verified signed-in account. Each like is one `MusicLike` row
  per `(userId, musicId)`; unlike deletes the row. The server action validates the
  desired state, verifies the track exists, requires a verified session, and is
  throttled per user (60 changes/minute).
- Counts are public for every visitor. Signed-out clicks redirect to
  `/sign-in?redirect=...` and return to the same page after login.
- The heart shows exact totals below 1,000 and truncates at whole thousands
  (`1,000–1,999` → `1k`, `12,345` → `12k`). The button's accessible label always
  announces the exact count, e.g. “Like Golden Hour. 1,999 likes”.
- The UI updates optimistically and rolls back with an error message if the
  server rejects the change; the track list and both Latest Release sections load
  the viewer's liked state server-side.

## Brand

- **Primary:** `#181711`
- **Secondary / background:** `#FFFFFF`
- **Accent:** `#F2CC0D`

## Local Android / Termux

The Next.js scripts use Webpack because Turbopack has no native android/arm64
bindings. `@next/swc-wasm-nodejs` and `@img/sharp-wasm32` are included so the
compiler and image optimization work locally. Node reports Termux as
`linux/arm64`, so force the WASM compiler for local commands. If the OpenClaw
Node wrapper rejects `--r=` in `NODE_OPTIONS`, put Termux's Node binary first:

```bash
PATH=/data/data/com.termux/files/usr/bin:$PATH NEXT_TEST_WASM=1 pnpm dev
PATH=/data/data/com.termux/files/usr/bin:$PATH NEXT_TEST_WASM=1 pnpm typecheck
PATH=/data/data/com.termux/files/usr/bin:$PATH NEXT_TEST_WASM=1 pnpm build
```

Do not set `NEXT_TEST_WASM` on Vercel or other native x64/arm64 hosts; those
builds use the normal native SWC binary.

PostgreSQL migrations are best applied from CI/Vercel or a machine with a
reachable database; the Prisma CLI's schema engine is not supported on Android.

## Security

See `SECURITY.md` for the implemented controls, required production
configuration, and remaining hardening work.

## Conventions

Read `AGENTS.md` — it is the canonical rules file for this repo and binds all
AI coding agents and contributors. `CLAUDE.md` imports it.
