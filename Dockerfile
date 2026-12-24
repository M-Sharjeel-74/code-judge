FROM node:26-alpine AS base
# Take Alpine security fixes released after the base image was built.
RUN apk upgrade --no-cache
WORKDIR /app

# Package lists only, so dependency layers are reused until a list changes.
FROM base AS manifests
COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
COPY apps/worker/package.json apps/worker/
COPY apps/runner/package.json apps/runner/
COPY packages/shared/package.json packages/shared/

FROM manifests AS deps
# Prisma's migration engine needs OpenSSL.
RUN apk add --no-cache openssl
RUN npm ci --no-audit --no-fund

# Development, lint, tests and migrations. Never shipped as the running app.
FROM deps AS dev
COPY --chown=node:node . .
RUN mkdir -p coverage && chown node:node coverage node_modules
USER node

FROM deps AS web-build
COPY . .
RUN npm run build

FROM manifests AS api-deps
RUN npm ci --omit=dev --no-audit --no-fund -w @code-judge/api
FROM manifests AS worker-deps
RUN npm ci --omit=dev --no-audit --no-fund -w @code-judge/worker
FROM manifests AS runner-deps
RUN npm ci --omit=dev --no-audit --no-fund -w @code-judge/runner

# Small production base: no npm, no build tools, no root.
FROM base AS runtime
RUN rm -rf /usr/local/lib/node_modules /usr/local/bin/npm /usr/local/bin/npx
ENV NODE_ENV=production
COPY package.json ./
COPY packages packages
USER node

FROM runtime AS api
COPY --from=api-deps /app/node_modules node_modules
COPY apps/api apps/api
COPY --from=web-build /app/apps/web/dist web
ENV WEB_DIR=/app/web
CMD ["node", "apps/api/src/index.js"]

FROM runtime AS worker
COPY --from=worker-deps /app/node_modules node_modules
COPY apps/worker apps/worker
CMD ["node", "apps/worker/src/index.js"]

FROM runtime AS runner
COPY --from=runner-deps /app/node_modules node_modules
COPY apps/runner apps/runner
CMD ["node", "apps/runner/src/index.js"]
