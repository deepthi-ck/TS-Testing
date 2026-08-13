FROM node:20-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev || npm install --omit=dev
COPY dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]
