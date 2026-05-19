# --- Build Stage ---
FROM node:20-alpine AS builder

WORKDIR /app

# Copy dependency files
COPY package*.json ./

# Install dependencies (runs sync-themes automatically)
RUN npm ci

# Copy codebase
COPY . .

# Inject production API environment variables for Vite build-time compilation
ENV VITE_API_URL=https://sundar-19-sundar-app.hf.space/api
ENV VITE_BACKEND_API_URL=https://sundar-19-sundar-app.hf.space/api
ENV VITE_SOLIDX_ENV=production

# Compile React/Vite application
RUN npm run build

# --- Production NGINX Stage ---
FROM nginx:alpine

# Copy built assets to NGINX HTML directory
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy NGINX configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose the port required by Hugging Face
EXPOSE 7860

# Run NGINX
CMD ["nginx", "-g", "daemon off;"]
