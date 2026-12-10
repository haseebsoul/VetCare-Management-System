# VetCare Multi-Shop Platform

## What this feature adds

VetCare supports separate veterinary-shop workspaces. Public registration creates a new organization and its first account as the shop owner. Every authenticated API request resolves the user's active organization from the signed-in account; organization IDs sent by the browser are not used to select tenant data.

### Roles

| Role | Access |
|---|---|
| Owner | Full shop management, shop profile, team accounts, products, suppliers, stock, sales and reports |
| Manager | Product and supplier management, stock receiving, sales, inventory and reports |
| Staff | Read shop records and record sales; cannot manage products/suppliers or receive stock |

An owner creates employee accounts from **Shop & team settings** and shares the sign-in details privately. Each employee can change their own password. Public registration creates a new shop only; it cannot join an existing shop.

## Local setup

1. Back up the MongoDB Atlas database before changing the application.
2. Install backend packages from `backend`: `npm install`.
3. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI`, a unique `JWT_SECRET` of at least 32 characters, and `CORS_ORIGINS=http://localhost:3000`.
4. Install frontend packages from `frontend`: `npm install`.
5. Copy `frontend/.env.example` to `frontend/.env`.
6. Configure `REACT_APP_API_URL=http://localhost:5000/api`.

### Migrate the existing VetCare shop

Do this **once**, before starting the updated backend against the existing Atlas database. The migration is not automatic.

1. Stop the old frontend/backend servers.
2. First run the read-only preview. It connects to Atlas and counts unassigned records but does not write or change indexes:

```powershell
cd C:\Users\Hp\Desktop\Task\vetcare\backend
npm run migrate:tenants:dry-run
```

3. Review the preview carefully. It should identify the existing administrator as the owner candidate and show the number of unassigned users, products, suppliers, stock batches, stock transactions and sales. Stop if the owner or counts are unexpected.
4. Take and verify a fresh Atlas backup or snapshot.
5. Only after reviewing the preview and verifying the backup, run the actual migration:

```powershell
npm run migrate:tenants
```

The migration creates or reuses **VetCare Main Shop**, assigns the existing administrator as its Owner, and assigns unassigned products, suppliers, batches, stock transactions and sales to that workspace. The administrator's email and password remain unchanged. On a retry, it prefers the owner already recorded on the migration workspace instead of selecting another employee.

The preview is read-only; the actual migration changes users, organization ownership, legacy records and the sale-number index. Do not start the updated backend until the migration completes successfully. Do not manually delete existing collections. If the preview or migration output is unexpected, stop and inspect the database backup before proceeding.

### Start locally

Backend:

```powershell
cd C:\Users\Hp\Desktop\Task\vetcare\backend
npm run dev
```

Frontend, in another PowerShell window:

```powershell
cd C:\Users\Hp\Desktop\Task\vetcare\frontend
npm start
```

Open `http://localhost:3000/register` to create a separate test shop, or `http://localhost:3000/login` to sign in to the migrated existing shop.

## Deploying for public use

- Deploy the React frontend on a static web host and the Express API on a Node-compatible host.
- Use HTTPS for both.
- Set `REACT_APP_API_URL` to the deployed HTTPS API base URL when building the frontend.
- Set backend `CORS_ORIGINS` to the exact public frontend origin(s), comma-separated. Do not leave the localhost origin as the only production origin.
- Configure `MONGO_URI` with a production Atlas database and a database user with the minimum required privileges.
- Use a strong, unique `JWT_SECRET` (at least 32 characters) and keep all secrets out of source control.
- Stock receipt and sale operations use MongoDB transactions. Use an Atlas replica-set deployment (Atlas clusters provide this).
- Back up the database and test restoration before onboarding real shops.

## Current release limitations — complete before open public launch

This is the first multi-shop implementation, not a fully hardened commercial SaaS release.

- Registration does not yet verify email ownership. Add an email verification workflow and production email provider before unrestricted public advertising.
- Password recovery by email is not yet implemented; signed-in users can change their own password.
- The public auth rate limiter is in-memory and per server process. Use a shared store such as Redis and add bot protection/CAPTCHA before running multiple API instances or opening registration to high traffic.
- Team account creation currently uses an owner-generated temporary password that must be shared privately. Email invitations and forced first-login password reset are future improvements.
- There is no billing/subscription enforcement; each shop is created on the basic free plan.
- Add automated backend integration tests for cross-organization access, roles, registration, migration, and FIFO stock deduction, and test restore from backup before production.

## Essential isolation rules

- Never accept an organization ID from a public form or query string as authorization.
- Every protected data query must filter by `req.organizationId`, which is resolved from the active user in the database after JWT verification.
- Every referenced product, supplier and batch must belong to the same organization before it is used in a write.
- Do not remove organization filters to make cross-shop data appear in a UI.
