# syntax=docker/dockerfile:1

# ---------- 1. Install dependencies with Bun ----------
FROM oven/bun:1.4 AS bun

FROM node:22-slim AS deps
WORKDIR /app
COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun
COPY package.json bun.lock .npmrc ./
RUN bun install --frozen-lockfile

# ---------- 2. Build the Next.js app ----------
FROM node:22-slim AS builder
WORKDIR /app
COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# The site reads its content from Sanity at build time, so the Sanity
# variables are required. NEXT_PUBLIC_* values are baked into the browser bundle.
ARG NEXT_PUBLIC_BASE_URL
ARG NEXT_PUBLIC_SANITY_PROJECT_ID
ARG NEXT_PUBLIC_SANITY_DATASET=production
ARG NEXT_PUBLIC_SANITY_API_VERSION
ARG SANITY_API_READ_TOKEN
ENV NEXT_PUBLIC_BASE_URL=$NEXT_PUBLIC_BASE_URL \
	NODE_OPTIONS=--max-old-space-size=3072 \
	NEXT_PUBLIC_SANITY_PROJECT_ID=$NEXT_PUBLIC_SANITY_PROJECT_ID \
	NEXT_PUBLIC_SANITY_DATASET=$NEXT_PUBLIC_SANITY_DATASET \
	NEXT_PUBLIC_SANITY_API_VERSION=$NEXT_PUBLIC_SANITY_API_VERSION \
	SANITY_API_READ_TOKEN=$SANITY_API_READ_TOKEN \
	NEXT_TELEMETRY_DISABLED=1 \
	NODE_ENV=production

RUN test -n "$NEXT_PUBLIC_SANITY_PROJECT_ID" || (echo 'Set NEXT_PUBLIC_SANITY_PROJECT_ID (and SANITY_API_READ_TOKEN) in Coolify > Environment Variables' && exit 1)
RUN bun run build

# ---------- 3. Small runtime image ----------
FROM node:22-slim AS runner
WORKDIR /app
ENV NODE_ENV=production \
	NEXT_TELEMETRY_DISABLED=1 \
	PORT=3000 \
	HOSTNAME=0.0.0.0

RUN groupadd --system --gid 1001 nodejs && useradd --system --uid 1001 --gid nodejs nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
	CMD node -e "fetch('http://127.0.0.1:3000/').then(r=>process.exit(r.status<500?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.js"]
