FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
COPY shared/package.json shared/package.json
COPY services/pricing/package.json services/pricing/package.json
RUN npm install
COPY . .
EXPOSE 4102
CMD ["npm", "--workspace", "@pulperia/pricing-service", "run", "dev"]
