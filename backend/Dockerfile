FROM php:8.2-apache

# Rozszerzenia PHP potrzebne w Symfony
RUN apt-get update && apt-get install -y \
    libicu-dev libzip-dev unzip git zlib1g-dev \
 && docker-php-ext-install intl pdo pdo_mysql zip opcache \
 && a2enmod rewrite headers \
 && rm -rf /var/lib/apt/lists/*

# Ustaw DocumentRoot na /public
RUN sed -i 's#/var/www/html#/var/www/html/public#g' /etc/apache2/sites-available/000-default.conf \
 && printf "\n<Directory /var/www/html/public>\n\tAllowOverride All\n\tRequire all granted\n</Directory>\n" >> /etc/apache2/sites-available/000-default.conf

WORKDIR /var/www/html

COPY . /var/www/html

# Instalacja Composera
RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer \
 && composer install --no-dev --optimize-autoloader

RUN chown -R www-data:www-data var

EXPOSE 80
