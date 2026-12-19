FROM node:20-slim

WORKDIR /app

# Install production dependencies first for fast Docker layer caching
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Copy runtime server and built client/assets
COPY server ./server
COPY public ./public

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/api/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "server/index.mjs"]
