FROM node:22

WORKDIR /app

# Dependencies used by shared code.
COPY package.json package-lock.json ./
RUN npm ci

# Gateway dependencies.
COPY gateway/package.json gateway/package-lock.json ./gateway/
RUN cd gateway && npm ci

COPY gateway ./gateway
COPY shared ./shared

WORKDIR /app/gateway

ENV PORT=8000
EXPOSE 8000

CMD ["npm", "start"]