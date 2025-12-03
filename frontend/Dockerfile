# Stage 1: Build static assets with Node
FROM node:18-alpine AS build

WORKDIR /app

# Install dependencies using lockfiles if present
COPY ./reactcms/package*.json ./
RUN npm ci || npm install

# Copy source and build
COPY ./reactcms/ .
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:alpine

# Copy built files
COPY --from=build /app/dist /usr/share/nginx/html

# Nginx config for SPA routing
COPY ./nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]