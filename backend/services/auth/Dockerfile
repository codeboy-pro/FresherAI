FROM node:22

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY services/auth/package.json services/auth/package-lock.json ./services/auth/
RUN cd services/auth && npm ci

COPY services/auth ./services/auth
COPY shared ./shared

WORKDIR /app/services/auth

ENV PORT=8001
EXPOSE 8001

CMD ["npm", "start"]