FROM node:22-bookworm-slim AS base

RUN apt-get update \
  && apt-get install -y --no-install-recommends ca-certificates openssl \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /workspace

FROM base AS build

COPY . .
RUN npm ci
RUN npm run prisma:generate
RUN npm run build

FROM base AS runtime

ENV NODE_ENV=production

COPY --from=build --chown=node:node /workspace /workspace

USER node
EXPOSE 3000 3001 3002

CMD ["npm", "run", "start", "--workspace=@pdp/web"]
