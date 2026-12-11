# DUCA UK site: Next.js 16 standalone server on Node 24 (Alpine).
# Build args (set as build-time variables in Coolify):
#   SITE_URL   public address, no trailing slash. Used for canonical links, sitemap and robots.txt.
#   SITE_LIVE  "1" lets search engines index the site; anything else keeps it noindex.
# No secrets or database are needed at build or run time.

FROM node:24-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM node:24-alpine AS builder
WORKDIR /app
ARG SITE_URL=https://www.duca-pumps.co.uk
ARG SITE_LIVE=0
ENV SITE_URL=$SITE_URL \
    SITE_LIVE=$SITE_LIVE \
    NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:24-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
# Only the standalone server, its static assets and public/ go into the final image.
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
COPY --from=builder --chown=node:node /app/public ./public
# The official Node image ships a non-root "node" user (uid 1000).
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/').then(r=>process.exit(r.status===200?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server.js"]
