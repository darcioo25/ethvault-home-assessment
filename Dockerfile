FROM node:20-alpine

RUN apk add --no-cache curl

WORKDIR /app

RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001 && \
    chown -R nextjs:nodejs /app

COPY package*.json ./
RUN npm ci && npm cache clean --force

COPY . .

USER nextjs

EXPOSE 4000

CMD ["npm", "run", "dev"]
