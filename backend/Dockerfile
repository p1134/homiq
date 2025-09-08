# Obraz bazowy z PHP 8.2 i Apache
FROM php:8.2-apache

# Włącz potrzebne rozszerzenia PHP
RUN docker-php-ext-install pdo pdo_mysql

# Skopiuj pliki aplikacji do katalogu Apache
COPY . /var/www/html

# Ustaw katalog roboczy
WORKDIR /var/www/html

# Zainstaluj Composer
RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer

# Zainstaluj zależności Symfony (bez dev)
RUN composer install --no-dev --optimize-autoloader

# Ustaw uprawnienia dla katalogów cache/logs
RUN chown -R www-data:www-data var

# Otwórz port 80
EXPOSE 80
