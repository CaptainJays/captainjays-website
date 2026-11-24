# Captain Jays website

Next.js 16 + Sanity CMS site (based on SanityPress). The CMS editor lives at `/admin`.

## Local development

```bash
cp .env.example .env.local   # then fill in the values
bun install
bun run dev
```

## Deploy with Coolify (one click)

The repo ships with a `Dockerfile` and `docker-compose.yml`, so Coolify can build and run it directly.

1. In Coolify, click **+ New Resource → Public/Private Repository** and pick this repo and branch.
2. For **Build Pack**, choose **Docker Compose** (it reads `docker-compose.yml` from the repo root).
3. Open the **Environment Variables** tab and add:

   | Variable | Required | Example | What it is |
   | --- | --- | --- | --- |
   | `NEXT_PUBLIC_BASE_URL` | yes | `https://captainjays.com` | The public URL of the site |
   | `NEXT_PUBLIC_SANITY_PROJECT_ID` | yes | `abcd1234` | Sanity project ID (sanity.io/manage) |
   | `NEXT_PUBLIC_SANITY_DATASET` | no | `production` | Sanity dataset, defaults to `production` |
   | `SANITY_API_READ_TOKEN` | yes | `sk...` | Sanity API token with **Viewer** permission |
   | `NEXT_PUBLIC_SANITY_API_VERSION` | no | `2026-06-17` | Leave empty to use the default |

   Make sure each variable is available at **build time** (Coolify's "Build Variable" checkbox, if shown), because the build fetches content from Sanity.
4. On the `web` service, set your **domain** (e.g. `https://captainjays.com`). The app listens on port **3000**; Coolify's proxy handles HTTPS.
5. Click **Deploy**.

Extra steps in Sanity (sanity.io/manage → your project → API):

- Add your domain under **CORS origins** with "Allow credentials" ticked, so the `/admin` Studio and live preview work.

### Notes

- Content published in Sanity shows up live without redeploying (Live Content API).
- If you change `NEXT_PUBLIC_*` values or Sanity redirects, redeploy, because those are baked in at build time.
- Test the image locally: `docker compose up --build` with a `.env` file next to `docker-compose.yml` holding the variables above, then open http://localhost:3000 (add `ports: ['3000:3000']` locally to reach it).
