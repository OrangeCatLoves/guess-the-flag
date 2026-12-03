# Deploying the backend: Fly.io (app) + Neon (PostgreSQL)

Target cost is about US$3 a month: one 256 MB machine in Singapore (about $2.78) plus Neon's free plan. The frontend stays a
static site (Render static sites or any static host).

Everything the app needs is in this folder: `Dockerfile`, `fly.toml`, `schema.sql`, `scripts/copy-db.js`.

## One rule: exactly ONE machine
Live game sessions are kept in this process's memory. Two machines would split players between them.
Always deploy with `fly deploy --ha=false` (Fly's default is two machines).

## Steps

### 1. Neon (the database)
1. Sign up at neon.com and create a project. Pick the **AWS Singapore** region (next to the Fly machine).
2. In the dashboard copy two connection strings: the **pooled** one (host contains `-pooler`) for the app, and the **direct**
   one for the one-time data copy.

### 2. Copy your data from Render
In the Render dashboard open your Postgres and copy its **External Database URL**. Then, from this `server/` folder (PowerShell):

```powershell
$env:SOURCE_URL = "<Render external url>"
$env:TARGET_URL = "<Neon DIRECT url>"
node scripts/copy-db.js
```
It creates the tables in Neon, copies every user, and verifies row counts and checksums. The source is only read.
Run it again with `--replace` right before the final switch, to pick up accounts created in the meantime.

### 3. Fly.io (the app)
First check your plan (Fly dashboard, organization dropdown). A **Free** organization gets $5 of usage a month, but going over
it bills the whole month at full price, so a second app can cost far more than its own price. A **Pay As You Go** organization has
no free allowance and no such cliff, so adding an app costs exactly that app's price.

This project runs as `guesstheflag-api` in the *personal* organization, which shows Pay As You Go (deployed 2026-12-02). If yours is
on Free, create a separate standalone organization for this app instead (organization dropdown, then **Create new organization**;
do NOT link its billing to your personal one, because linking merges the bills and is reported to be permanent).

```powershell
fly auth login
fly apps create guesstheflag-api --org personal      # use `apps create`, not `fly launch` (launch can add paid extras)
cd server
fly secrets import -a guesstheflag-api < secrets.env # NAME=VALUE lines: DATABASE_URL (Neon POOLED url), JWT_SECRET, FRONTEND_URL
fly deploy --ha=false --remote-only
fly status -a guesstheflag-api                       # must show ONE machine
```
- **JWT_SECRET:** any long random value works. A new one logs everyone out once; reusing the Render value keeps existing logins valid.
- **Windows tip:** piping secrets from PowerShell can add an invisible character in front of the first name, which Fly rejects.
  Redirect from a plain ASCII file as above, then delete the file.
- **Windows tip:** Smart App Control blocks Fly's unsigned `flyctl.exe`. Deploy from GitHub Actions or another machine, or turn it off.

Check `https://guesstheflag-api.fly.dev/health` returns `ok`.

### 4. Test before switching anyone over
Temporarily allow your local frontend: `fly secrets set -a <app-name> FRONTEND_URL="https://guesstheflag.net,http://localhost:5173"`.
In the repo root `.env` set `VITE_API_URL=https://<app-name>.fly.dev`, run `npm run dev`, sign in with an existing account and play.
Afterwards set `FRONTEND_URL` back to the real site only.

### 5. Switch over
1. Re-run the copy with `--replace` (step 2).
2. In your frontend host, set `VITE_API_URL=https://<app-name>.fly.dev` (plus the `VITE_ADSENSE_SLOT_*` ad IDs) and redeploy the frontend.
   Vite bakes these in at build time, so a redeploy is required.
3. Open the live site, sign in, play a game, check the leaderboard.

   **From this moment Neon holds the real data and the Render database is a stale snapshot. NEVER run `copy-db.js --replace`
   from Render again: it would overwrite newer sign-ups with old data.** (Done for this project on 2026-12-03.)
4. Optional custom API address: `fly certs add api.guesstheflag.net -a <app-name>`, add the DNS record Fly shows, then use
   `https://api.guesstheflag.net` as `VITE_API_URL`.

### 6. Clean up
Keep the Render services for a few days as a fallback, then delete the web service and the Postgres to stop the billing.
To roll back before then: point `VITE_API_URL` back at Render and redeploy the frontend (accounts created on Fly meanwhile will not exist there).

## Running it
- Deploys and restarts end live games (sessions are in memory). Deploy at a quiet time.
- Memory: `fly scale memory 512 -a <app-name>` if the machine runs short (about $1.90 a month more in Singapore).
- Neon free plan: 100 compute-hours a month, and the database sleeps after 5 minutes idle (it wakes in about a second).
  Leaderboards and profiles are cached in memory for 10 minutes (`LEADERBOARD_CACHE_TTL_MS`) and refreshed whenever a score is saved,
  so repeat visitors do not wake it. Watch usage in the Neon dashboard.
- Moving to another Postgres later (Fly Managed Postgres, Supabase, RDS...) is: run `scripts/copy-db.js` with the new `TARGET_URL`, then
  `fly secrets set DATABASE_URL=...`. The app uses plain PostgreSQL, so nothing else changes.
