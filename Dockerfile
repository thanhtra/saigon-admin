# ========================
# BUILD STAGE
# ========================
FROM node:22-alpine AS builder

ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_TELEMETRY_DISABLED=1

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build


# ========================
# PRODUCTION STAGE
# ========================
FROM node:22-alpine

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3002
ENV HOSTNAME=0.0.0.0

RUN apk add --no-cache curl

# user cố định uid/gid để cấp quyền tmpfs
RUN addgroup -S -g 1001 app && adduser -S -u 1001 -G app app

COPY --from=builder --chown=app:app /app/.next/standalone ./
COPY --from=builder --chown=app:app /app/.next/static ./.next/static
COPY --from=builder --chown=app:app /app/public ./public

USER app

EXPOSE 3002

CMD ["node", "server.js"]




# # ========================
# # BUILD STAGE
# # ========================
# FROM node:18-alpine AS builder

# ARG NEXT_PUBLIC_API_URL
# ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

# WORKDIR /app

# COPY package.json package-lock.json ./
# RUN npm ci

# COPY . .
# RUN npm run build


# # ========================
# # PRODUCTION STAGE
# # ========================
# FROM node:18-alpine

# WORKDIR /app

# ENV NODE_ENV=production
# ENV PORT=3002

# # install minimal runtime deps (optional but safe)
# RUN apk add --no-cache curl

# # create non-root user
# RUN addgroup -S app && adduser -S app -G app

# # copy standalone output
# COPY --from=builder /app/.next/standalone ./
# COPY --from=builder /app/.next/static ./.next/static
# COPY --from=builder /app/public ./public

# # permissions
# RUN chown -R app:app /app

# USER app

# EXPOSE 3002

# CMD ["node", "server.js"]
