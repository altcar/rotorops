FROM node:22-alpine

WORKDIR /app

# Install wrangler
RUN npm install -g wrangler

# Copy worker files
COPY worker/ ./

# Expose port
EXPOSE 8787

# Run wrangler dev
CMD ["wrangler", "dev", "--port", "8787", "--ip", "0.0.0.0"]