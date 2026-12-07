# Vercel container deployment

This project is a Laravel 13 + Inertia/Vue application. It is deployed as a
Vercel Container Function using the root `Dockerfile.vercel`, with FrankenPHP
serving Laravel's `public/index.php`.

## Vercel project settings

- Keep the project root directory at the repository root.
- Do not set a static Output Directory such as `dist` or `public`.
- Keep Build Command and Install Command at their defaults; Vercel detects
  `Dockerfile.vercel` and builds the container image.
- The container listens on port 80 by default. Do not set a different
  `PORT` unless the Caddy site address is changed to match it.

## Required production environment

Set these in Vercel Project Settings → Environment Variables (Production and
Preview as appropriate):

| Variable | Production value |
| --- | --- |
| `APP_NAME` | `SIGELATIK` |
| `APP_ENV` | `production` |
| `APP_DEBUG` | `false` |
| `APP_KEY` | A new key generated for this production environment |
| `APP_URL` | The deployed HTTPS URL |
| `DB_CONNECTION` | `mysql` |
| `DB_HOST` | Hostname of a remotely reachable production MySQL server |
| `DB_PORT` | Production MySQL port |
| `DB_DATABASE` | Production database name |
| `DB_USERNAME` | Least-privilege production database user |
| `DB_PASSWORD` | Production database password |
| `SESSION_DRIVER` | `database` |
| `CACHE_STORE` | `database` |
| `QUEUE_CONNECTION` | `sync` unless a separate queue worker is operated |
| `BROADCAST_CONNECTION` | `log` until an external Reverb/Pusher-compatible broadcaster is configured |
| `FILESYSTEM_DISK` | `public` only for temporary testing; configure object storage before production file uploads |

Never copy the development `APP_KEY` or credentials from `.env.example`
into Vercel. Generate a unique production key and keep it secret.

## Database setup

The local Laragon database is not reachable from Vercel as `127.0.0.1`.
Provision a remote production MySQL database, create a least-privilege
application user, configure the environment variables above, then run
`php artisan migrate --force` against that database from a trusted machine
with the production database connection configured.

Do not run migrations during image build: the image build must not need access
to production secrets or a production database.

## Important runtime limitations

Vercel container instances are stateless and can scale down. The current
application stores ticket/SOP attachments on Laravel's `public` filesystem
disk. Those files can disappear or become unavailable on another instance
unless the app is changed to use persistent object storage (S3-compatible
storage, for example). Database rows alone do not preserve the uploaded bytes.

The current example environment uses database sessions and cache, which are
appropriate only when the production database is reachable and the relevant
migrations have run. A database queue connection requires a separate worker;
use `QUEUE_CONNECTION=sync` until a worker service is configured.

The app's chat event implements `ShouldBroadcastNow`, but the example
broadcast driver is `log`. Real-time chat requires an externally reachable
Reverb/Pusher-compatible broadcasting service and matching server/client
environment variables. A Reverb daemon should not be assumed to run inside
this request-driven Vercel container.

## Local image validation

With Docker installed and running:

```sh
docker build -f Dockerfile.vercel -t sigelatik-vercel .
docker run --rm -p 8080:80 \
  -e APP_KEY='base64:replace-with-a-real-key' \
  -e DB_CONNECTION=sqlite \
  -e DB_DATABASE=/tmp/sigelatik.sqlite \
  -e SESSION_DRIVER=file \
  -e CACHE_STORE=file \
  -e QUEUE_CONNECTION=sync \
  sigelatik-vercel
```

The local command only checks that the HTTP container starts. It does not
prove production database connectivity, uploaded-file persistence, SSO
integration, or live broadcasting.
