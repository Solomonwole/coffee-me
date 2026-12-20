# syntax=docker/dockerfile:1

# ---- base: shared starting point ----
FROM node:24-alpine AS base
WORKDIR /app

# ---- deps: install every workspace's dependencies (dev included) ----
FROM base AS deps
COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
COPY packages/shared/package.json packages/shared/
RUN npm ci --ignore-scripts

# ---- dev: what Docker Compose runs, source is bind-mounted in ----
FROM deps AS dev
ENV NODE_ENV=development
WORKDIR /app/apps/api
EXPOSE 4000
CMD ["node", "--watch", "src/index.ts"]

# ---- build: compile TypeScript to dist/ ----
FROM deps AS build
COPY tsconfig.base.json ./
COPY apps/api apps/api
RUN npm run build --workspace @coffee-me/api

# ---- prod: small runtime image, no dev tools, not root ----
FROM node:24-alpine AS prod
ENV NODE_ENV=production
WORKDIR /app
COPY --chown=node:node apps/api/package.json ./package.json
COPY --from=build --chown=node:node /app/apps/api/dist ./dist
USER node
EXPOSE 4000
CMD ["node", "dist/index.js"]