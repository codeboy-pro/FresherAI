FROM node:22

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY services/roadmap/package.json services/roadmap/package-lock.json ./services/roadmap/
RUN cd services/roadmap && npm ci

COPY services/roadmap ./services/roadmap
COPY shared ./shared

WORKDIR /app/services/roadmap

ENV PORT=8004
EXPOSE 8004

CMD ["npm", "start"]