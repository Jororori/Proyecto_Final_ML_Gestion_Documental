FROM node:20-alpine

WORKDIR /app

COPY package.json ./
RUN npm install

COPY ./src ./src

RUN mkdir -p /app/uploads/tramites /app/uploads/cvs

EXPOSE 4000

CMD ["npm", "run", "dev"]
