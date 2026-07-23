# --- Build Stage ---
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

# Copy dependency files
COPY package*.json ./

# Install all dependencies (including devDependencies for Nest CLI and TypeScript compiler)
RUN npm ci

# Copy codebase
COPY . .

# Build the application
RUN npm run build

# --- Production Stage ---
FROM node:20-alpine AS runner

WORKDIR /usr/src/app

# Set node environment
ENV NODE_ENV=production

# Copy dependency files
COPY package*.json ./

# Install only production dependencies
RUN npm ci --only=production

# Copy compiled files and source directory from builder stage
COPY --from=builder /usr/src/app/dist ./dist
COPY --from=builder /usr/src/app/src ./src
COPY --from=builder /usr/src/app/media-files-storage ./media-files-storage

# Create dynamic storage folders just in case
RUN mkdir -p uploads media-uploads logs

# Expose port (default NestJS 7860 for Hugging Face)
EXPOSE 7860

# Start the server
CMD ["node", "dist/main.js"]
