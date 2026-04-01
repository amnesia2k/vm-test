FROM oven/bun:1 AS base

WORKDIR /usr/src/app

COPY package.json bun.lock ./

RUN bun install --frozen-lockfile --production

COPY . .

ENV NODE_ENV=production

EXPOSE 5001

CMD ["bun", "src/server.ts"]