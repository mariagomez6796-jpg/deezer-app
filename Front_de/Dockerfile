FROM node:20-alpine

WORKDIR /app

RUN npm install -g pnpm

COPY . .

# 👇 ESTA ES LA CLAVE
ENV CI=true

RUN pnpm install --no-frozen-lockfile

CMD ["pnpm", "dev"]