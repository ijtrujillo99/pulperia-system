FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
COPY shared/package.json shared/package.json
COPY services/notifications/package.json services/notifications/package.json
RUN npm install
COPY . .
EXPOSE 4101
CMD ["npm", "--workspace", "@pulperia/notifications-service", "run", "dev"]
