#!/bin/sh
set -eu

chown www-data:www-data "$(dirname "$DB_DATABASE")"
runuser -u www-data -- touch "$DB_DATABASE"
runuser -u www-data -- php artisan migrate --force --no-interaction

exec docker-php-entrypoint "$@"
