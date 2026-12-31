FROM node:22

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY services/resume/package.json services/resume/package-lock.json ./services/resume/
RUN cd services/resume && npm ci

COPY services/resume ./services/resume
COPY shared ./shared

WORKDIR /app/services/resume

ENV PORT=8002
EXPOSE 8002

CMD ["npm", "start"]