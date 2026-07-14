# ================================================================
# Sample Dockerfile (Node.js)
# Replace this with the right Dockerfile for your stack
# ================================================================

FROM node:20-alpine

WORKDIR /app

# Copy package files first (better layer caching)
COPY package*.json ./
RUN npm install --omit=dev

# Copy application source
COPY src/ ./src/

# Expose the port your app listens on
# Must match "port" in apps.json
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:3000/ || exit 1

# Run as non-root user for security
USER node

CMD ["node", "src/index.js"]