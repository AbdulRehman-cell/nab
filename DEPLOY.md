# Deploy Guide — Render (under 5 minutes)

This app is a Node.js/Express server (with MongoDB via Mongoose) that serves a
built client app. Deployment target: **Render** using the included `Dockerfile`.

## Prerequisites

- A [Render](https://render.com) account (free to sign up)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) free cluster (or any reachable MongoDB URI)
- This repo pushed to GitHub/GitLab

## Assumptions made in this config

- Your server exposes a health endpoint at `GET /healthz` (add this route if missing — see below).
- Your client build output lands in `client/dist` (Vite) or `client/build` (CRA) — the Dockerfile copies both, whichever exists.
- Your `server/index.js` reads `process.env.PORT`, `process.env.MONGO_URI`, and `process.env.CORS_ORIGIN`.

If `/healthz` doesn't exist yet, add this near your other routes in `server/index.js`:

```js
app.get("/healthz", (req, res) => res.status(200).json({ status: "ok" }));
```

## Step 1 — Get a MongoDB connection string

1. Create a free cluster at MongoDB Atlas.
2. Add a database user and allow network access from `0.0.0.0/0` (or Render's IPs).
3. Copy the connection string, e.g.
   `mongodb+srv://user:pass@cluster0.mongodb.net/nab?retryWrites=true&w=majority`

## Step 2 — Push the repo (with these new files) to GitHub

```bash
git add .
git commit -m "Add production deployment config"
git push origin main
```

## Step 3 — Create the Render service

**Option A: One-click via `render.yaml` (Blueprint)**

```bash
# In Render dashboard: New -> Blueprint -> select this repo -> Apply
```

Render will detect `render.yaml`, build the Docker image, and prompt you to fill in
`MONGO_URI` and `CORS_ORIGIN` (marked `sync: false`).

**Option B: Manual web service**

```bash
# In Render dashboard: New -> Web Service -> connect this repo
# Runtime: Docker
# Dockerfile path: ./Dockerfile
# Health check path: /healthz
```

Then add environment variables in the Render dashboard:

```
NODE_ENV=production
PORT=10000
MONGO_URI=<your Atlas connection string>
CORS_ORIGIN=https://<your-render-service>.onrender.com
```

## Step 4 — Deploy

Render auto-deploys on every push to `main`. To trigger manually:

```bash
git commit --allow-empty -m "trigger deploy"
git push origin main
```

## Step 5 (optional) — Enable CI auto-deploy via GitHub Actions

1. In Render, go to your service → **Settings** → **Deploy Hook** → copy the URL.
2. In GitHub repo → **Settings** → **Secrets and variables** → **Actions**, add:
   - `RENDER_DEPLOY_HOOK_URL` = (the URL you copied)
3. Now every push to `main` runs tests/build in CI, then triggers Render deploy.

## Verify it's live

```bash
curl https://<your-render-service>.onrender.com/healthz
```

You should see: `{"status":"ok"}`

## Local testing before deploying

```bash
docker compose up --build
curl http://localhost:10000/healthz