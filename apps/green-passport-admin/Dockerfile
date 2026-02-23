ARG GPASS_GREEN_PASSPORT_ADMIN_DEPLOYMENT_ENV
ARG GPASS_IS_LOCAL_DEV
ARG GPASS_GREEN_PASSPORT_ADMIN_ASSET_DOMAIN
ARG GPASS_GREEN_PASSPORT_ADMIN_API_DOMAIN
ARG GPASS_GREEN_PASSPORT_ADMIN_PUBLIC_DOMAIN
ARG GPASS_GREEN_PASSPORT_ADMIN_LIFF_ID

# Base image with pnpm and turbo
FROM node:20.18-alpine AS base
RUN npm install -g pnpm@10.16.1 turbo@2
WORKDIR /app

# Prune stage - create minimal monorepo subset
FROM base AS pruner
COPY . .
RUN turbo prune green-passport-admin --docker

# Builder stage - install deps and build
FROM base AS builder

# Copy pruned lockfile and package.jsons (for better caching)
COPY --from=pruner /app/out/json/ .

# Install dependencies for the pruned workspace only
RUN pnpm install --frozen-lockfile --ignore-scripts

# Copy pruned source code
COPY --from=pruner /app/out/full/ .

# Build the specific app using turbo
RUN turbo run build --filter=green-passport-admin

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
COPY --from=builder --chown=nextjs:nodejs /app/apps/green-passport-admin/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/green-passport-admin/.next/static ./apps/green-passport-admin/.next/static

# Copy public and messages folders if they exist
COPY --from=builder --chown=nextjs:nodejs /app/apps/green-passport-admin/public ./apps/green-passport-admin/public
COPY --from=builder --chown=nextjs:nodejs /app/apps/green-passport-admin/messages ./apps/green-passport-admin/messages

USER nextjs

# Expose port
EXPOSE $PORT

# The standalone output includes the server.js at the app level
CMD ["node", "apps/green-passport-admin/server.js"]
