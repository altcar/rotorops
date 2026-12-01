FROM node:22-alpine

WORKDIR /app

# Install wrangler for optional local dev/deploy
RUN npm install -g wrangler@3

# Copy worker and tests
COPY worker/ ./worker/
COPY tests/ ./tests/

# Default: run the smoke test suite against the live URL
# Override BASE_URL to test a local wrangler dev instance
ENV BASE_URL=https://rotorops.hheylau.workers.dev

CMD ["node", "tests/test.js"]