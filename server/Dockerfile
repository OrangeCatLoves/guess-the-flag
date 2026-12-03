# GuessTheFlag backend (Express + Socket.IO) as one small container. Used by Fly.io (see DEPLOY.md);
# it runs on any host that runs Docker:
#   docker build -t guesstheflag-api .
#   docker run -p 8080:8080 -e JWT_SECRET=... -e DATABASE_URL=... -e FRONTEND_URL=http://localhost:5173 guesstheflag-api

# ---- build: install production dependencies (bcrypt normally arrives prebuilt; the tools are only the fallback)
FROM node:22-bookworm-slim AS build
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends python3 make g++ && rm -rf /var/lib/apt/lists/*
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# ---- run: the code, its dependencies, and the flag images
FROM node:22-bookworm-slim
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /app/node_modules ./node_modules
COPY package.json ./
COPY src ./src
COPY assets ./assets
ENV PORT=8080
EXPOSE 8080
# the server serves ./assets relative to its working directory, so it must start from /app
USER node
CMD ["node", "src/index.js"]
