FROM node:18

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

# TODO: build adimini ekle
CMD ["npx", "ts-node", "src/server.ts"]
