FROM node:20.18-alpine AS base
RUN npm install -g pnpm@10.16.1 turbo@2
WORKDIR /app

COPY pnpm-workspace.yaml pnpm-lock.yaml package.json ./

# Copy all workspace packages (needed for workspace dependencies)
COPY packages ./packages
COPY apps/green-passport-web/package.json ./apps/green-passport-web/

# Install dependencies for the entire monorepo (ignore scripts to skip husky in Docker)
RUN pnpm install --frozen-lockfile --ignore-scripts

# Copy the app source code
COPY apps/green-passport-web ./apps/green-passport-web

# Build the specific app
WORKDIR /app/apps/green-passport-web
RUN pnpm build

# ----------------------------
# Runner image
FROM node:20.18-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy standalone output
COPY --from=base --chown=nextjs:nodejs /app/apps/green-passport-web/.next/standalone ./
COPY --from=base --chown=nextjs:nodejs /app/apps/green-passport-web/.next/static ./apps/green-passport-web/.next/static
COPY --from=base --chown=nextjs:nodejs /app/apps/green-passport-web/messages ./apps/green-passport-web/messages

# Copy public and messages folders if they exist
COPY --from=base --chown=nextjs:nodejs /app/apps/green-passport-web/public ./apps/green-passport-web/public
COPY --from=base --chown=nextjs:nodejs /app/apps/green-passport-web/messages ./apps/green-passport-web/messages

USER nextjs

# Expose port
EXPOSE $PORT

# The standalone output includes the server.js at the app level
CMD ["node", "apps/green-passport-web/server.js"]