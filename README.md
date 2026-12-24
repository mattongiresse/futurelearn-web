# FUTURELEARN AND SERVICES — site web

Site vitrine de l'agence d'immigration FUTURELEARN AND SERVICES (Yaoundé).
Laravel 13 · Inertia 3 · React 19 · TypeScript · Tailwind CSS 4 · Motion.

## Démarrer en local

```bash
composer install
npm install
cp .env.example .env        # puis : php artisan key:generate
php artisan migrate --seed  # crée la base SQLite et remplit le contenu
composer run dev            # serveur Laravel + Vite, http://localhost:8000
```

Tests : `php artisan test`

## Où modifier le contenu

| Contenu | Fichier |
|---|---|
| Destinations, services, témoignages | `database/seeders/*Seeder.php`, puis `php artisan db:seed` |
| Coordonnées, WhatsApp, carte, valeurs, étapes du processus | `config/site.php` |
| Photos | `public/images/` (crédits dans `public/images/CREDITS.md`) |
| Pages | `resources/js/pages/` |
| Couleurs et typographies | `resources/css/app.css` (bloc `@theme`) |

Les seeders peuvent être relancés sans créer de doublons. Un élément peut être masqué
sans être supprimé avec la colonne `is_published`.

⚠ Les **témoignages** sont des exemples fictifs : remplacez-les par de vrais avis clients
(avec leur accord) avant la mise en ligne.

## Formulaire de contact

Chaque message est enregistré dans la table `contact_messages`, puis deux emails partent :
une notification à l'agence (`AGENCY_EMAIL`) et un accusé de réception au visiteur.
Protections : validation côté serveur, champ piège anti-robots, 5 envois max / 10 min par IP.

En local, les emails sont écrits dans `storage/logs/laravel.log`. En production :

```dotenv
MAIL_MAILER=brevo
BREVO_API_KEY=xkeysib-...
MAIL_FROM_ADDRESS="anto.flory.future@gmail.com"   # adresse validée dans Brevo
```

## Mise en production

Hébergement PHP 8.3+ avec la racine web sur `public/`.

```bash
composer install --no-dev --optimize-autoloader
npm ci && npm run build
php artisan migrate --force --seed
php artisan optimize
```
