# syntax=docker/dockerfile:1

# Stage 1: dependencies (todas as deps, usadas por development e build)
FROM node:22-alpine AS dependencies
WORKDIR /usr/src/app
COPY package.json package-lock.json ./
RUN npm ci

# Stage 2: development (hot reload local via docker-compose)
FROM dependencies AS development
ENV NODE_ENV=development
WORKDIR /usr/src/app
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev"]

# Stage 3: build (compila TypeScript e reduz para deps de produção)
FROM dependencies AS build
WORKDIR /usr/src/app
COPY tsconfig.json ./
COPY src ./src
RUN npm run build && npm prune --omit=dev

# Stage 4: production (imagem final mínima e não-root)
FROM node:22-alpine AS production

ENV NODE_ENV=production
ENV TZ=America/Sao_Paulo

WORKDIR /usr/src/app

RUN addgroup -S appgroup && adduser -S appuser -G appgroup

COPY --from=build /usr/src/app/node_modules ./node_modules
COPY --from=build /usr/src/app/dist ./dist
COPY package.json ./

USER appuser

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "require('http').get('http://127.0.0.1:3000/health',(r)=>process.exit(r.statusCode===200?0:1)).on('error',()=>process.exit(1))"

CMD ["node", "dist/main.js"]
