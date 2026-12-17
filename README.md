# PITWALL STUDIO

F1 race strategy, telemetry and race engineer workbench. Build Plan A and Plan B tyre and power unit strategies, run a lap-by-lap race against 10 rival teams, and get Monte Carlo finish predictions.

Build by Farel Bayone Meijabar

## Features
- 24 circuits (plus custom circuits), 11 teams, 7 weather presets
- Plan A vs Plan B stint builder with PU modes, Safety Car and rain events
- Live race mode: live timing, car condition, radio log, pit wall advice, qualifying, chaos mode
- Interactive charts and analytics (pace, position, gap, tyre strategy, temperatures, radar)
- 50-seed Monte Carlo finish prediction
- Netlify Functions + Neon PostgreSQL backend (schema and API included)

## Project structure
```
public/index.html          the app (single file, no build step)
netlify/functions/         health, circuits, scenarios, auth-github
db/schema.sql              Neon PostgreSQL schema
netlify.toml               Netlify config
```

## Current status
The app runs fully in the browser and saves scenarios in localStorage. The API functions and schema are ready, but the frontend does not call `/api/*` yet.

## Run locally
```
npm install
npm install -g netlify-cli
netlify dev
```

## Environment variables
Copy `.env.example` to `.env` for local work, and add the same keys in Netlify (Site configuration > Environment variables).
- `DATABASE_URL` Neon connection string
- `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` (optional, for GitHub login)

## Disclaimer
Team ratings, circuit figures and telemetry are modelled approximations, not official F1 data. This is an unofficial fan project, not affiliated with Formula 1.
