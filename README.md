# VetCare — Veterinary Shop Management

VetCare is a MERN application for veterinary retailers. The multi-shop version gives each business a private workspace for products, suppliers, stock batches, sales, stock history and reports.

## Main features

- Public shop registration and owner login.
- Isolated shop workspaces backed by MongoDB organization ownership.
- Owner, Manager and Staff roles enforced by backend middleware.
- Owner-managed employee accounts and shop profile.
- Product and supplier management.
- Batch-level stock receiving and expiry tracking.
- Sales with server-side pricing and FIFO batch deduction.
- Stock movement history and reports.
- Responsive public landing page and protected management workspace.

## Tech stack

- React and React Router
- Node.js and Express
- MongoDB Atlas and Mongoose
- JWT authentication and bcrypt password hashing

## Setup

Read **[docs/MULTI_SHOP_PLATFORM.md](docs/MULTI_SHOP_PLATFORM.md)** before using the multi-shop branch against an existing database.

Backend:

```powershell
cd backend
npm install
copy .env.example .env
```

Frontend (in another terminal):

```powershell
cd frontend
npm install
copy .env.example .env
```

Set the required values in both environment files. Never commit real database credentials or JWT secrets.

### Existing single-shop data

Before changing the existing Atlas database, run the migration preview:

```powershell
cd backend
npm run migrate:tenants:dry-run
```

Review the owner candidate and unassigned-record counts. Then take and verify a fresh MongoDB Atlas backup. Only after those checks, run the one-time migration:

```powershell
npm run migrate:tenants
```

The migration assigns the existing admin and the existing shop's products, suppliers, batches, transactions and sales to **VetCare Main Shop**. The existing admin's email and password are preserved. Never run the actual migration before reviewing the preview and verifying a restorable backup.

### Start the app

Backend:

```powershell
cd backend
npm run dev
```

Frontend:

```powershell
cd frontend
npm start
```

Open `http://localhost:3000/welcome`. New businesses use **Create Shop**. Existing users use **Login**.

## Roles

| Role | Main permissions |
|---|---|
| Owner | Full shop access; manage shop profile and team |
| Manager | Products, suppliers, stock receiving, sales and reports |
| Staff | Read shop data and record sales |

All tenant data access is enforced by the backend using the authenticated account's organization, not a browser-supplied shop ID.

## Production readiness

The first multi-shop implementation still needs email verification, email-based password recovery, a shared rate-limit store, bot protection, billing if required, and automated cross-tenant security tests before unrestricted public launch. See **[docs/MULTI_SHOP_PLATFORM.md](docs/MULTI_SHOP_PLATFORM.md)** for deployment and migration details.
