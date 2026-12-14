FROM node:26-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
RUN addgroup -S app && adduser -S app -G app
USER app
CMD ["node", "src/app.ts"]