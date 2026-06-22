# Build stage for frontend
FROM node:18-alpine AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/src ./src
COPY frontend/public ./public
RUN npm run build

# Backend stage
FROM node:18-alpine
WORKDIR /app

# Copy backend
COPY backend/package*.json ./backend/
WORKDIR /app/backend
RUN npm install --production

# Copy built frontend to backend public directory
COPY --from=frontend-builder /app/frontend/build /app/backend/public

# Set working directory back to app root for startup
WORKDIR /app/backend

# Expose port
EXPOSE 3001

# Start backend server
CMD ["node", "/app/backend/server.js"]
