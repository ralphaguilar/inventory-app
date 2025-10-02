# server/Dockerfile
FROM node:20-bookworm-slim

RUN apt-get update && apt-get install -y --no-install-recommends openssl && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy manifests first to leverage Docker layer caching
COPY package*.json ./
# Use npm ci if lockfile exists, otherwise fallback to npm install
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

# Prisma needs schema to generate client
COPY prisma ./prisma
RUN npx prisma generate

# App source
COPY src ./src

ENV NODE_ENV=production
EXPOSE 8080
CMD ["node", "src/index.js"]
