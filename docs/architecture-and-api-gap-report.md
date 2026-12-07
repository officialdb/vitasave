# VitaSave — Architecture Audit & Backend API Gap Report

**Date:** 2026-12-07  
**Scope:** Existing FastAPI Backend (`backend/`), Flutter Patient App (`lib/`), PostgreSQL/Neon Database Schema, and Requirements for the Next.js Web Platform (`web/`).

---

## 1. Executive Summary

VitaSave already has a modular **FastAPI + SQLAlchemy 2.0 + Alembic** backend (`backend/`) connected to a **Neon PostgreSQL 18** database (`vitasave` database on project `muddy-sound-06969159`, `dev` branch, schema revision `c70db719a211`) and a **Flutter/Dart** mobile patient app (`lib/`).

The FastAPI backend exposes **16 routers (94 OpenAPI paths)** covering patient authentication, KYC profile submission, wallet balances/top-ups, AI triage sessions, provider directory search, patient-scoped care sessions, claims, referrals, caregivers, notifications, support tickets, and initial admin CRUD/overview routes.

However, the **Hospital Management System (HMS) / Full EHR Portal** and the full **Internal VitaSave Admin Portal** require substantial backend extensions that do **not yet exist** in FastAPI. Per project rules, Next.js will **not** re-implement backend business logic, perform independent financial calculations, or write directly to database tables. All existing FastAPI routes are consumed directly via a thin server-side HTTP-only session proxy, and all missing backend endpoints are documented below with explicit contracts.

---

## 2. Existing Architecture & Inventory

### 2.1 Backend Stack & Configuration (`backend/`)
- **Framework:** FastAPI `0.165.2`, Starlette `1.10.0`, Pydantic v2 (`pydantic-settings`), SQLAlchemy 2.0, Alembic (`c70db719a211`).
- **Database:** Neon PostgreSQL (`postgresql+psycopg://...`) configured in `backend/.env` (with SQLite fallback in `app/core/config.py`). All 15 Alembic tables exist in Neon (`alembic_version`, `users`, `auth_sessions`, `wallets`, `notification_preferences`, `notifications`, `kyc_profiles`, `triage_sessions`, `triage_messages`, `care_sessions`, `providers`, `claims`, `referrals`, `caregivers`, `support_tickets`), currently empty (0 rows).
- **Auth & Session Management (`app/core/security.py`, `app/core/deps.py`, `app/api/v1/endpoints/auth.py`):**
  - Password hashing: `passlib` with `pbkdf2_sha256`.
  - JWT (`HS256`): `access_token` (`type="access"`, 60 min default) and `refresh_token` (`type="refresh"`, 30 days default, `jti` + `sid` bound to `auth_sessions` row with rotation & revocation).
  - Roles enforced in `deps.py` & `admin.py`: `"user"`, `"admin"`, `"super_admin"`.
  - `get_current_user` validates active user; `get_current_admin_user` enforces `role in {"admin", "super_admin"}`.
- **CORS (`app/main.py`):** Currently `allow_origins=["*"]` with `allow_credentials=True` (must be restricted to explicit web origins in production).

### 2.2 Existing API Surface (16 Routers, `/api/v1`)

| Domain | Implemented Endpoints | Ownership / Scoping Today | Notes / Gaps Observed |
|---|---|---|---|
| **Health** | `GET /health`, `GET /ready`, `GET /account/health`, `GET /account/status` | Public / `current_user` | Operational; `/account/status` checks active, verified, wallet, unread count. |
| **Auth & Users** | `POST /auth/register`, `/login`, `/refresh`, `/logout`, `/password-reset/request`, `/password-reset/confirm`; `GET/PATCH/DELETE /users/me`, `GET /users/me/profile`, `/settings` | Public / `current_user` | Password reset prints token to stdout (`TODO: integrate email service`). No `GET/DELETE /auth/sessions` endpoint despite `auth_sessions` table existing. No provider staff roles or `provider_id` claim. |
| **KYC** | `GET /kyc`, `/kyc/status`, `/kyc/documents`, `POST /kyc/tier-1`, `POST /kyc/tier-2` | `current_user` | Tier-1 auto-verifies (`nin` column). Tier-2 sets `pending_review`. No `/admin/kyc` review/approve/reject endpoints exist. |
| **Wallet** | `GET /wallet`, `/wallet/overview`, `/wallet/transactions`, `POST /wallet/topups`, `GET/POST/PATCH /wallet/autosave` | `current_user` | `Wallet.currency_code` model defaults to `"NGN"`, migration `0001` sets server default `'USD'`, Flutter fallback uses `'KES'`. `/wallet/transactions` returns `{"items": []}` (stub). `/wallet/autosave` returns static message strings. `POST /wallet/topups` increments balance without ledger transaction or payment verification. |
| **Triage** | `POST/GET /triage/sessions`, `GET/PATCH /triage/sessions/{id}`, `POST/GET /messages`, `POST /consent`, `/submit`, `GET /history`, `/history/{id}`, `/recommendations/{id}`, `/nearby-facilities` | `current_user` | Keyword-based urgency derivation + hardcoded 3 nearby facilities. No clinician visibility into patient triage sessions. |
| **Providers** | `GET /providers`, `/providers/search`, `GET /providers/{id}`, `/facilities`, `/services`, `/reviews`, `/coverage` | Public read | Auto-seeds 4 Lagos providers when table is empty. Flat model (`category` = `Hospitals`, `Labs`, `Pharmacies`, `Specialists`; JSON lists for `specialties`, `services`, `facilities`, `coverage`, `reviews`). No branch, department, staff, pricing, or self-service management. |
| **Care Sessions** | `GET/POST /sessions`, `/active`, `/waiting`, `/scheduled`, `GET/PATCH /sessions/{id}`, `/start`, `/end`, `/reschedule`, `/cancel`, `POST/GET /sessions/{id}/token`, `/join`, `/leave` | `current_user` only | `CareSession` stores `provider_name` string (no `provider_id` FK!). Generates 5-min `VS-XXXX` token. No escrow lock on `Wallet.pending_balance_cents`, no provider token check-in/verification, no provider-specific allocations, no expiry refund job. |
| **Claims** | `GET/POST /claims`, `GET /claims/{id}`, `/authorize`, `/approve`, `/decline`, `/receipt`, `/documents`, `/audit` | `current_user` only | `Claim` has optional `provider_id` FK, `net_payout_cents = max(amount - fee, 0)`, `documents` JSON, `audit_trail` JSON. Missing: link to `care_session_id` / allocation cap enforcement, partial-claim fresh-approval guard, provider claim submission endpoint, file upload storage. |
| **Referrals** | `GET/POST /referrals`, `GET /referrals/{id}`, `/accept`, `/decline`, `/fulfill` | `current_user` only | Patient-scoped only. Providers cannot query inbound/outbound referrals or issue network/external referrals. No clinical record attachment or external provider letter/report verification fields. |
| **Caregivers** | `GET/POST /caregivers`, `/invitations`, `GET/PATCH/DELETE /caregivers/{id}`, `/invitations/{id}/accept\|decline\|resend` | `current_user` only | Functional invite & audit trail on patient account; no caregiver-scoped proxy login/approval token for claims. |
| **Notifications & Support** | `GET /notifications`, `/preferences`, `PATCH /preferences`, `/{id}/read`, `/read-all`, `DELETE /{id}`; `GET /support/faqs`, `/topics`, `POST/GET /support/tickets`, `/close` | Public FAQs / `current_user` | Operational; missing admin notification broadcast endpoint. |
| **Admin** | `GET /admin/overview`, `GET/PATCH /admin/users/*`, `GET/POST/PATCH/DELETE /admin/providers/*`, `GET/PATCH /admin/claims/*`, `GET/PATCH /admin/referrals/*`, `GET/PATCH /admin/caregivers/*`, `GET/PATCH/POST /admin/support/tickets/*` | `admin`, `super_admin` | Functional CRUD over users, providers, claims, referrals, caregivers, tickets. Missing: care sessions, wallets, immutable ledger, settlements, disputes, reconciliation, KYC review, provider verification workflow, fraud/risk alerts, compliance/consent/break-glass audit, internal staff RBAC, platform settings. |

### 2.3 Flutter Mobile App Alignment (`lib/`)
- Connected live to FastAPI: Auth (`register`, `login`, `refresh`, `logout`, `password-reset`, `users/me`), `POST /kyc/tier-1`, `GET /wallet/overview`, `POST /wallet/topups`.
- Still using local mock/UI state on mobile despite backend routes existing: `ProviderSearchScreen`, `CreateSessionScreen`, `SessionTokenScreen`, `AuthorizationRequestScreen`, `ClaimDetailScreen`, `ReferralNotificationScreen`, `CaregiverManagementScreen`, `TransactionHistoryScreen`, `Triage*Screen`.
- Brand design system observed in Flutter: `#F9F9FF` surface, `#FFFFFF` elevated cards, `#F3F3FA` low surface, `#0030A0` primary deep clinical blue, `#0F45CF` primary container blue, `#516600` / `#C7F32C` VitaSave secondary accent, `#2E7D32` success, `#F57F17` warning, `#BA1A1A`/`#C62828` danger, `#C4C5D7` hairline borders, `Inter` typography, `₦` (NGN) currency display.

---

## 3. Critical Gaps & Required FastAPI Extensions

To support the full Hospital Management System (EHR) Portal and Internal Admin Portal without duplicating backend logic in Next.js, the following FastAPI modules, database migrations, and security guards are required:

### 3.1 Authentication, RBAC & Multi-Tenant Provider Isolation
- **Gaps:** Only `"user"`, `"admin"`, `"super_admin"` roles exist. No `provider_id` / `branch_id` tenancy, no facility staff roles, no separation-of-duties admin roles, no MFA/session management API.
- **Required FastAPI Extensions:**
  - Add `provider_staff` (`id`, `user_id`, `provider_id`, `branch_id`, `department_id`, `staff_role`: `facility_admin | clinician | nurse | pharmacist | lab_technician | billing_officer | receptionist`, `license_number`, `registry_body`, `credential_status`, `is_active`).
  - Add `admin_roles` / granular permissions (`super_admin`, `operations_admin`, `finance_approver`, `compliance_officer`, `provider_verifier`, `support_agent`) enforcing maker-checker separation of duties for settlements, suspensions, and clinical audit access.
  - Expose `GET /api/v1/auth/sessions` and `DELETE /api/v1/auth/sessions/{session_id}` backed by existing `auth_sessions`.
  - Add `GET /api/v1/provider/auth/context` returning the authenticated staff user's `provider`, `branch`, `departments`, `capabilities` (`has_internal_lab`, `has_internal_pharmacy`), and granular permissions.

### 3.2 Provider, Facility, Department & Service Catalogue Configuration
- **Gaps:** `providers` is a flat directory table without branches, internal departments, staff credentials, structured schedules, or itemized service pricing.
- **Required FastAPI Extensions:**
  - `POST /api/v1/providers/onboarding` (self-registration application with regulatory docs).
  - `GET/PATCH /api/v1/provider/profile` (provider type: `hospital | clinic | laboratory | pharmacy`, capability toggles `has_internal_lab`, `has_internal_pharmacy`, operating hours).
  - `GET/POST/PATCH /api/v1/provider/branches`, `/departments`, `/staff`, `/services` (itemized service pricing `unit_price_cents`, `currency_code`, `department_id`, `vitasave_covered`).
  - Enforce that internal lab/pharmacy departments operate under the parent hospital's `provider_id` rather than spawning separate provider tenants.

### 3.3 Patient Management, Identity Resolution & NDPA Consent
- **Gaps:** `users` table serves mobile patients only; no clinical patient registry (`MRN`), walk-in patient creation, duplicate detection, controlled merge, or non-NIN/BVN lookup guards.
- **Required FastAPI Extensions:**
  - `patients` table (`id`, `mrn`, `linked_user_id` nullable, `full_name`, `date_of_birth`, `sex`, `blood_group`, `genotype`, `phone_number`, `email`, `address`, `emergency_contact`, `consent_preferences`).
  - `GET/POST/PATCH /api/v1/provider/patients` (search by MRN, name, phone, VitaSave patient ID — **explicitly blocking unrestricted search by raw NIN/BVN**).
  - `POST /api/v1/provider/patients/{id}/link-user`, `GET /api/v1/provider/patients/duplicates`, `POST /api/v1/provider/patients/merge` (audited merge preserving provenance).
  - `GET/POST/PATCH /api/v1/provider/patients/{id}/caregivers` and `/consents`.

### 3.4 Full HL7 FHIR R4-Aligned EHR & Origin-Provider Sharing / Break-Glass
- **Gaps:** Zero clinical EHR tables exist in FastAPI today (only patient `triage_sessions`).
- **Required FastAPI Extensions (FHIR R4-aligned resource schemas + immutable versioning):**
  - `GET/POST /api/v1/ehr/patients/{patient_id}/summary` (longitudinal medical history, active allergies, immunizations, active meds).
  - `GET/POST /api/v1/ehr/patients/{patient_id}/vitals`, `/allergies`, `/conditions` (diagnoses), `/immunizations`, `/documents`.
  - `GET/POST/PATCH /api/v1/ehr/patients/{patient_id}/encounters` (consultations, clinical notes, treatment plans, procedures, admissions/discharges, follow-ups).
  - Signing & Amendment Rules: `POST /api/v1/ehr/records/{record_type}/{id}/sign` locks the record; `POST /api/v1/ehr/records/{record_type}/{id}/amend` appends an immutable amendment entry retaining original author, `origin_provider_id`, `facility_id`, timestamps, and reason.
  - Prescriptions & Orders: `GET/POST /api/v1/ehr/patients/{patient_id}/prescriptions`, `/lab-orders`, `/imaging-orders`.
  - **Origin-Provider Record Sharing & Break-Glass:**
    - `GET/POST /api/v1/ehr/sharing/grants` & `/requests` (separate `patient_authorized_at` and `origin_provider_approved_at` states, scope by record categories/IDs, `expires_at`, `revoked_at`).
    - `POST /api/v1/ehr/sharing/grants/{id}/approve|reject|revoke`.
    - `POST /api/v1/ehr/patients/{patient_id}/break-glass` (requires clinical justification, role check, short TTL e.g. 1–4h, immutable alert to compliance & patient).
    - `GET /api/v1/ehr/patients/{patient_id}/access-logs` (every external view/export logged).

### 3.5 Hospital/Clinic, Laboratory & Pharmacy Operations
- **Gaps:** No appointment/queue, ward/bed/admission, lab specimen/result, or pharmacy dispensing/inventory backend endpoints exist.
- **Required FastAPI Extensions:**
  - **Clinic/Hospital Ops:** `/api/v1/provider/appointments` (scheduled & walk-in), `/check-in`, `/queue`, `/wards`, `/beds`, `/admissions` (admit, transfer, discharge).
  - **Internal Lab Ops:** `/api/v1/provider/lab/orders` (receive internal orders, sample collection/barcode tracking, assign technician, enter results, supervisor sign-off/approve, upload PDF report, deliver to authorized providers, or convert to external lab referral).
  - **Internal Pharmacy Ops:** `/api/v1/provider/pharmacy/prescriptions` (validate, dispense full/partial with quantity tracking), `/api/v1/provider/pharmacy/inventory` (medications, batch number, expiry dates, stock-level alerts, or convert to external pharmacy referral).

### 3.6 Provider-Scoped Referrals (Network & External)
- **Gaps:** Existing `/api/v1/referrals` only exposes `Referral.user_id == current_user.id`.
- **Required FastAPI Extensions:**
  - `GET/POST /api/v1/provider/referrals` (inbound & outbound scoped by `from_provider_id` / `to_provider_id`), `POST /api/v1/provider/referrals/{id}/accept|decline|fulfill`.
  - Extend `Referral` model with `referral_type` (`vitasave_network | external`), `encounter_id`, `care_session_id`, `shared_record_grant_id`, `external_provider_contact`, `letter_reference`, `external_reports` (`source`, `uploaded_by`, `verification_status`).

### 3.7 Billing, Care-Session Financial Safeguards & Settlements
- **Gaps:** `CareSession` lacks `provider_id` and escrow reservation logic; `Claim` lacks `care_session_id` / `allocation_id` enforcement, partial-claim fresh-approval rule, and provider submission route; `Wallet` lacks an immutable ledger table and currency standardization (`NGN` vs `0001` `'USD'`).
- **Required FastAPI Extensions:**
  - **Token & Session Validation:** `POST /api/v1/provider/care-sessions/validate-token` (validates `VS-XXXX` + expiry + patient identity, binds/scopes `provider_id`, returns remaining allocation).
  - **Allocations & Claims Safeguards:** `care_session_allocations` table per provider; enforce `sum(claims) <= allocation_cents`; track partial vs settled claims; require fresh patient/caregiver authorization endpoint (`POST /api/v1/provider/care-sessions/{id}/additional-authorization`) whenever a subsequent claim occurs after an allocation is claimed/settled; enforce unused funds release/refund on session close/expiry.
  - **Billing & Invoices:** `GET/POST /api/v1/provider/invoices` (itemized charges, patient self-pay / cash / external payment records explicitly isolated from VitaSave claims & settlements).
  - **Settlements & Ledger:** `ledger_entries` (immutable double-entry), `settlements` (`/api/v1/provider/settlements`), fixing `wallets.currency_code` default alignment to `NGN`.

### 3.8 Internal Admin Portal Extensions
- **Gaps:** `/api/v1/admin/*` covers basic user/provider/claim/referral/caregiver/ticket CRUD, but lacks financial ledger, KYC approval, verification workflow, fraud/risk, compliance/DPIA/NDPA oversight, and internal RBAC.
- **Required FastAPI Extensions:**
  - **Provider Onboarding & Verification:** `POST /api/v1/admin/providers/{id}/verify|reject|suspend|reactivate`, branch oversight.
  - **KYC & User Investigations:** `GET /api/v1/admin/kyc/pending`, `POST /api/v1/admin/kyc/{id}/approve|reject`, `POST /api/v1/admin/users/{id}/investigate` (masked sensitive IDs unless audited justification provided).
  - **Financial Operations:** `GET /api/v1/admin/sessions`, `GET /api/v1/admin/wallets`, `GET /api/v1/admin/ledger`, `GET/POST /api/v1/admin/settlements`, `GET/PATCH /api/v1/admin/disputes`, `GET/POST /api/v1/admin/reconciliation` (with dual-approval / maker-checker enforcement).
  - **Risk & Compliance:** `GET/PATCH /api/v1/admin/risk/alerts`, `GET /api/v1/admin/compliance/consents`, `GET /api/v1/admin/compliance/access-logs`, `GET /api/v1/admin/compliance/break-glass`, `POST /api/v1/admin/compliance/clinical-access-request` (explicitly audited justification required before viewing clinical content).
  - **Platform Admin:** `GET/POST/PATCH /api/v1/admin/staff`, `/roles`, `POST /api/v1/admin/notifications/broadcast`, `GET/PATCH /api/v1/admin/settings`.

---

## 4. Web Platform Architecture (`web/`)

1. **Single Unified Next.js + TypeScript App Router Workspace (`web/`):**
   - `/` — Public VitaSave landing page (human-centered healthcare value proposition; zero developer/infrastructure jargon or fabricated metrics).
   - `/provider/login` and `/provider/*` — Multi-provider configurable HMS & Full EHR Portal (adapts dynamically to `hospital`, `clinic`, `laboratory`, `pharmacy`, and configured internal capabilities/departments/permissions).
   - `/admin/login` and `/admin/*` — Internal VitaSave Admin Portal (role-gated, separation-of-duties aware, audited clinical-investigation boundary).
2. **Authentication & Security Architecture:**
   - Thin Next.js Route Handlers (`/api/session/*` and `/api/backend/[...path]`) store FastAPI `access_token` and `refresh_token` in `HttpOnly; SameSite=Lax` cookies, refresh proactively/reactively against FastAPI `/api/v1/auth/refresh`, and forward Bearer tokens to `VITASAVE_API_BASE_URL` (no JWTs in `localStorage`, zero financial logic or direct DB writes in Next.js).
   - Next.js Middleware protects `/provider/*` and `/admin/*` server-side before page rendering.
3. **Live Backend Integration + Honest Dependency Surfacing:**
   - Every implemented FastAPI endpoint connects live to FastAPI.
   - Modules waiting on documented FastAPI extensions cleanly detect `404`/`501` backend dependency gaps and display the exact required FastAPI contract, while supporting an explicitly labeled, non-production **Development Preview** dataset (`NEXT_PUBLIC_ENABLE_DEV_PREVIEW=true` or preview toggle) strictly isolated from live production workflows.
