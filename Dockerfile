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
ENV PORT=10000

# Uprawnienia do uruchamiania frankenphp
RUN setcap -r /usr/local/bin/frankenphp
RUN chmod +x /usr/local/bin/frankenphp
RUN ls -l /usr/local/bin/frankenphp


# Cache Symfony
RUN chmod +x bin/console \
 && php bin/console cache:clear --no-warmup --env=prod \
 && php bin/console cache:warmup --env=prod

# Caddy/FrankenPHP konfiguracja
COPY docker/Caddyfile /etc/caddy/Caddyfile

# Upewnij się, że kontener działa jako root
USER root

EXPOSE 10000
