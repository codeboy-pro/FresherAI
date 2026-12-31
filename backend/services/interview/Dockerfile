FROM node:22

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY services/interview/package.json services/interview/package-lock.json ./services/interview/
RUN cd services/interview && npm ci

COPY services/interview ./services/interview
COPY shared ./shared

WORKDIR /app/services/interview

ENV PORT=8003
EXPOSE 8003

CMD ["npm", "start"]