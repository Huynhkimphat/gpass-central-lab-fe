ARG GPASS_CENTRAL_LAB_DEPLOYMENT_ENV
ARG GPASS_IS_LOCAL_DEV
ARG GPASS_CENTRAL_LAB_ASSET_DOMAIN
ARG GPASS_CENTRAL_LAB_API_DOMAIN
ARG GPASS_CENTRAL_LAB_PUBLIC_DOMAIN
ARG GPASS_CENTRAL_LAB_LIFF_ID

# Base image with pnpm and turbo
FROM node:20.18-alpine AS base
RUN npm install -g pnpm@10.16.1 turbo@2
WORKDIR /app

# Prune stage - create minimal monorepo subset
FROM base AS pruner
COPY . .
RUN turbo prune central-lab-portal --docker

# Builder stage - install deps and build
FROM base AS builder

# Copy pruned lockfile and package.jsons (for better caching)
COPY --from=pruner /app/out/json/ .

# Install dependencies for the pruned workspace only
RUN pnpm install --frozen-lockfile --ignore-scripts

# Copy pruned source code
COPY --from=pruner /app/out/full/ .

# Build the specific app using turbo
RUN turbo run build --filter=central-lab-portal

# ----------------------------
# Runner image
FROM node:20.18-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Install gettext (includes envsubst)
RUN apk add --no-cache gettext

# Copy standalone output
COPY --from=builder --chown=nextjs:nodejs /app/apps/central-lab-portal/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/central-lab-portal/.next/static ./apps/central-lab-portal/.next/static

# Copy public and messages folders if they exist
COPY --from=builder --chown=nextjs:nodejs /app/apps/central-lab-portal/public ./apps/central-lab-portal/public
COPY --from=builder --chown=nextjs:nodejs /app/apps/central-lab-portal/messages ./apps/central-lab-portal/messages

USER nextjs

# Expose port
EXPOSE $PORT

# The standalone output includes the server.js at the app level
CMD ["node", "apps/central-lab-portal/server.js"]
