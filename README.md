# Bistro Delight — Restaurant MERN application

This project contains a public restaurant website, a protected admin dashboard, an Express/Mongoose API, and MongoDB.

## Routes

### Public website
- `/` — homepage
- `/menu` — live menu from MongoDB (available items only)
- `/about` — restaurant story
- `/contact` — contact information placeholders

### Admin
- `/dashboard/admin` — administrator login
- `/dashboard/admin/overview` — protected overview
- `/dashboard/admin/menus` — protected menu management

## 1. Configure environment

From the project root:

```bash
cp .env.example .env
```

Edit `.env`. Set unique values for:
- `MONGO_INITDB_ROOT_PASSWORD`
- `JWT_SECRET` (use a long random value)
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD` (at least 12 characters)

The sample values are for local learning only. Do not commit `.env`.

This Compose file deliberately references the named volume `02_stucture_3tier_project_mongodb-data` used by the earlier project directory, so your existing MongoDB data can be reused. Confirm the volume exists with `docker volume ls` before starting. If your actual old volume has a different name, update the `name:` under `volumes.mongodb-data` to that exact existing volume name.

If your existing MongoDB volume already has a root user, changing `MONGO_INITDB_ROOT_PASSWORD` in `.env` does not change that existing database user's password. Keep the credentials matching the existing database, or perform a planned credential migration. Do not delete the volume to solve a login issue.

## 2. Build and start

```bash
docker compose up -d --build
docker compose ps
```

Wait until MongoDB is healthy and backend is healthy.

## 3. Create the first admin account

Run once:

```bash
docker compose exec backend npm run create-admin
```

The script reads `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` from the backend environment. It hashes the password with bcrypt before saving it. If the account already exists, it does not overwrite it.

## 4. Open the application

- Customer website: `http://localhost/`
- Menu: `http://localhost/menu`
- Admin login: `http://localhost/dashboard/admin`

On an EC2 host, use your instance's public DNS/IP instead of localhost. Configure the EC2 security group to allow HTTP 80 and SSH only from your trusted IP. MongoDB and backend port 5000 are not published to the host.

## 5. Useful commands

```bash
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs -f mongo
docker compose ps
curl http://localhost/api/health
curl http://localhost/api/menus
```

To rebuild after code changes:

```bash
docker compose up -d --build
```

Do not use `docker compose down -v` unless you intentionally want to delete the MongoDB data volume.

## API

Public:
- `GET /api/health`
- `GET /api/menus`
- `GET /api/menus/:id` (available items only)
- `POST /api/auth/login`

Admin session:
- `GET /api/auth/me`
- `POST /api/auth/logout`

Admin-only menu operations:
- `GET /api/menus/admin/all`
- `POST /api/menus`
- `PUT /api/menus/:id`
- `DELETE /api/menus/:id`

Authentication uses a signed JWT stored in an HttpOnly cookie. The browser sends it with same-origin `/api` requests. The backend enforces authorization; React route protection is only an additional user-interface layer.

## Local development without Docker

Start MongoDB and set a suitable `MONGO_URI` in the root `.env`. Then:

```bash
cd restaurant-backend
npm install
npm run create-admin
npm run dev
```

In another terminal:

```bash
cd restaurant-frontend
npm install
npm run dev
```

Vite proxies `/api` to `http://localhost:5000` by default. Set `VITE_DEV_API_TARGET` if your API runs elsewhere.

## Before production

- Put the site behind HTTPS and set `COOKIE_SECURE=true`.
- Use a dedicated least-privilege MongoDB application user rather than MongoDB root credentials for the backend.
- Use a strong, unique JWT secret and admin password.
- Add rate limiting to login and consider audit logging and password reset procedures.
- Replace sample restaurant contact details and stock food imagery.
- Configure backups for MongoDB; a Docker volume is not a backup.
