FROM node:22

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY services/billing/package.json services/billing/package-lock.json ./services/billing/
RUN cd services/billing && npm ci

COPY services/billing ./services/billing
COPY shared ./shared

WORKDIR /app/services/billing

ENV PORT=8005
EXPOSE 8005

CMD ["npm", "start"]