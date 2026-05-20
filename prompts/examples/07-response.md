```dockerfile
# Етап 1: Збірка
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install

# Етап 2: Продакшн
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY . .
EXPOSE 3000
CMD ["node", "src/app.js"]