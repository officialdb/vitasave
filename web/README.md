# VitaSave Web Platform

Unified **Next.js + TypeScript** web platform for VitaSave, integrating with the existing Python FastAPI backend (`../backend`).

## Application Routes

- `/` — Public VitaSave landing page for patients and healthcare providers.
- `/provider/login` — Healthcare Provider sign-in.
- `/provider/*` — Configurable Hospital Management System (HMS) & HL7 FHIR R4-aligned Full EHR Portal supporting Hospitals, Clinics, Laboratories, and Pharmacies:
  - `/provider` — Contextual overview adapted to facility type and staff role
  - `/provider/patients` & `/provider/patients/[id]` — Patient registration, MRN search (with raw NIN/BVN lookup guards), duplicate resolution, longitudinal EHR, record-sharing approvals, external access logs, and break-glass access
  - `/provider/operations` — Appointments, walk-ins, check-in queue, and inpatient wards/beds
  - `/provider/laboratory` — Internal lab order queue, sample collection, result approval, and external lab routing
  - `/provider/pharmacy` — Prescription validation, partial dispensing, batch/expiry inventory, and stock alerts
  - `/provider/referrals` — VitaSave network electronic referrals and external non-VitaSave referral letters/reports
  - `/provider/billing` — Care-session token validation, allocation caps, partial-claim fresh-approval safeguards, and separate direct self-pay billing
  - `/provider/facility` — Facility profile, branches, departments, staff credentials, and service pricing catalogue
- `/admin/login` — Restricted Internal VitaSave Staff sign-in.
- `/admin/*` — Internal VitaSave Admin Portal:
  - `/admin` — Operations overview (`/api/v1/admin/overview`)
  - `/admin/users` — Patient account status, caregivers, and support tickets
  - `/admin/providers` — Provider onboarding, verification, and suspension
  - `/admin/finance` — Claims oversight, care-session monitoring, and immutable ledger explorer
  - `/admin/compliance` — Risk alerts, NDPA data governance, break-glass audits, and audited clinical investigation gate
  - `/admin/platform` — Internal RBAC separation of duties, notification dispatch, and platform configuration

## Architecture & Security

- **FastAPI Single Source of Truth:** Business logic, authentication, authorization, and financial settlements reside in `../backend`. Next.js never computes authoritative payouts or writes directly to database tables.
- **HTTP-Only Cookie Session Bridge:** `/api/session/*` and `/api/backend/[...path]` store FastAPI JWTs in `HttpOnly; SameSite=Lax` cookies and handle refresh-token rotation server-side.
- **Route Protection:** `src/proxy.ts` and server layouts (`src/app/provider/(workspace)/layout.tsx`, `src/app/admin/(workspace)/layout.tsx`) enforce portal access before rendering protected pages.
- **Backend Gap Documentation:** See `../docs/architecture-and-api-gap-report.md` for all existing FastAPI contracts and required backend extensions.

## Development Setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

Set `VITASAVE_API_BASE_URL` in `.env.local` to your running FastAPI server (default `http://127.0.0.1:8000/api/v1`).

## Verification Commands

```bash
npm test
npm run typecheck
npm run lint
npm run build
```
