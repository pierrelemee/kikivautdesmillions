# Contexte de build : racine du dépôt (questions.json y est partagé).
FROM node:24-alpine AS deps
WORKDIR /repo/jeu
COPY jeu/package.json jeu/package-lock.json ./
RUN npm ci

FROM node:24-alpine AS build
WORKDIR /repo
COPY questions.json ./
COPY jeu ./jeu
COPY --from=deps /repo/jeu/node_modules ./jeu/node_modules
WORKDIR /repo/jeu
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM node:24-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /repo/jeu/.next/standalone ./
COPY --from=build --chown=node:node /repo/jeu/.next/static ./jeu/.next/static
COPY --from=build --chown=node:node /repo/jeu/public ./jeu/public
USER node
EXPOSE 3000
CMD ["node", "jeu/server.js"]
