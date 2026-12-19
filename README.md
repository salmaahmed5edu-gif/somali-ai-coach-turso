# Somali AI Resume & Interview Coach — Turso edition

## File map
| Path | Purpose |
|---|---|
| `db/schema.sql` | Turso/libSQL schema (users, user_profiles, cv_reports, checklist_items) |
| `lib/db.js` | Turso client — reads `TURSO_*` env vars (server only) |
| `lib/session.js` | Signed httpOnly session cookie + signed one-time-code challenge |
| `lib/otp.js` | Code delivery (demo mode shows code on screen; plug real email here) |
| `lib/http.js`, `lib/data.js` | Route wrapper (method/auth/errors) and "load everything for this user" query |
| `api/auth/{request,verify,logout}.js` | Sign-in flow |
| `api/me.js` | GET session + profile + checklist + latest CV report |
| `api/profile.js` | PUT name + wizard settings |
| `api/cv.js` | POST a CV analysis |
| `api/checklist.js` | PUT checklist state |
| `scripts/migrate.js` | Applies `db/schema.sql` |
| `server.js` | Local dev server (same handlers Vercel runs) |
| `public/` | `index.html`, `style.css` (unchanged), `script.js` (localStorage removed) |

## Setup
1. `npm install`
2. Create the database (Turso CLI): 
   `turso db create somali-coach` → `turso db show somali-coach --url` → `turso db tokens create somali-coach`
3. `cp .env.example .env` and fill in `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, and a 32+ char `SESSION_SECRET`.
4. `npm run migrate` (prints "✓ Schema applied")
5. `npm start` → http://localhost:3000

### Deploy (Vercel)
Add the same 4 env vars in Project → Settings → Environment Variables, then deploy. `api/` becomes serverless functions, `public/` is served statically.

## Verify persistence
1. Sign in (name + email → code shown on screen → Verify), finish the wizard.
2. Analyze a CV, tick two checklist items, switch language.
3. Hard-refresh (or open a new tab): you land on the dashboard with the same score, CV text, checklist and language.
4. Logout → refresh: sign-in screen. Sign in with the same email: everything is back.
5. Optional: `turso db shell somali-coach "select * from checklist_items;"`
