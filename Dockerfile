# 1) Build frontendu (Vite)
FROM node:20-alpine AS frontend
WORKDIR /app/frontend
COPY frontend/ ./
RUN npm ci && npm run build

# 2) Composer (vendor) bez dev + bez auto-scripts
FROM composer:2 AS vendor
WORKDIR /app/backend
COPY backend/ ./
RUN composer install --no-dev --prefer-dist --no-progress --no-interaction --no-scripts

# 3) Final: FrankenPHP (PHP 8.3 + Caddy)
FROM dunglas/frankenphp:1.1-php8.3 AS app
WORKDIR /app/backend

# PHP rozszerzenia potrzebne przez Symfony/Firebase SDK
RUN install-php-extensions \
    mbstring curl intl sodium bcmath opcache

# Symfony backend
COPY backend/ ./
COPY --from=vendor /app/backend/vendor /app/backend/vendor

# Frontend build (index.html + dist/) → do Symfony'owego public/
COPY --from=frontend /app/public/index.html /app/backend/public/index.html
COPY --from=frontend /app/public/dist /app/backend/public/dist

# Produkcyjne środowisko
ENV APP_ENV=prod

# Firebase service account (ustawimy ścieżkę przez env i volume)
# ENV FIREBASE_CREDENTIALS=/secrets/firebase.json
# ENV FIREBASE_DATABASE_URL=...

# Cache Symfony
RUN chmod +x bin/console \
 && php bin/console cache:clear --no-warmup --env=prod \
 && php bin/console cache:warmup --env=prod

# Caddy/FrankenPHP konfiguracja
COPY docker/Caddyfile /etc/caddy/Caddyfile

EXPOSE 80
