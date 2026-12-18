FROM docker.io/library/php:8.5-apache-trixie AS runtime
WORKDIR /var/www/html

RUN a2enmod rewrite \
    && sed -ri 's/^Listen 80$/Listen 8000/' /etc/apache2/ports.conf \
    && sed -ri 's!<VirtualHost \*:80>!<VirtualHost *:8000>!; s!DocumentRoot /var/www/html!DocumentRoot /var/www/html/public!' \
        /etc/apache2/sites-available/000-default.conf

FROM runtime AS deps
COPY --from=docker.io/library/composer:2.9 /usr/bin/composer /usr/bin/composer
RUN apt-get update \
    && apt-get install -y --no-install-recommends unzip \
    && rm -rf /var/lib/apt/lists/*
COPY composer.json composer.lock ./
RUN composer install --no-dev --prefer-dist --no-interaction --no-progress --no-scripts --no-autoloader
COPY . .
RUN composer dump-autoload --no-dev --optimize --no-interaction

FROM runtime
COPY --from=deps /var/www/html /var/www/html
RUN mkdir -p storage/framework/cache/data storage/framework/sessions storage/framework/views storage/logs \
    && chown -R www-data:www-data storage bootstrap/cache
COPY --chmod=755 docker-entrypoint.sh /usr/local/bin/bike-studio-entrypoint
EXPOSE 8000
ENTRYPOINT ["bike-studio-entrypoint"]
CMD ["apache2-foreground"]
