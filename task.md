# VitaSave — Screen Build Order

> **Design references:** `Designs/<screen_name>/`  
> **Implementation target:** `lib/screens/<screen_name>.dart`

---

## Phase 1 — Launch & Onboarding

- [x] **Splash Screen** — `splash_screen`
- [x] **Welcome Screen** — `welcome_screen`
- [x] **Consent / T&C Screen** — `consent_t_c_screen`
- [x] **Privacy Consent Screen** — `privacy_consent_screen`

## Phase 2 — Authentication

- [x] **Phone Number Entry** — `phone_number_entry`
- [x] **OTP Verification** — `otp_verification`
- [x] **PIN Setup** — `pin_setup`
- [x] **PIN Confirmation** — `pin_confirmation`
- [x] **Biometric Enrollment** — `biometric_enrollment`
- [x] **Login Screen** — `login_screen`
- [x] **Registration Screen** — `registration_screen`

## Phase 3 — KYC

- [x] **KYC Tier 1 Screen** — `kyc_tier_1_screen`
- [x] **KYC Tier 2 Screen** — `kyc_tier_2_screen`
- [x] **KYC Status Screen** — `kyc_status_screen`
- [x] **KYC Success Screen** — `kyc_success_screen`

## Phase 4 — Dashboard & Wallet

- [x] **Dashboard Home Screen** — `dashboard_home_screen`
- [x] **Wallet Overview Screen** — `wallet_overview_screen`
- [x] **Top Up Screen** — `top_up_screen`
- [x] **Top Up Success Screen** — `top_up_success_screen`
- [x] **Transaction History Screen** — `transaction_history_screen`
- [x] **Transaction Detail Screen** — `transaction_detail_screen`

## Phase 5 — Auto-Save

- [x] **Auto Save Setup Screen** — `auto_save_setup_screen`
- [x] **Auto Save Management Screen** — `auto_save_management_screen`

## Phase 6 — Triage (Health Assessment)

- [x] **Triage Consent Screen** — `triage_consent_screen`
- [x] **Triage Chat Screen** — `triage_chat_screen`
- [x] **Triage Result Screen** — `triage_result_screen`
- [x] **Triage History Screen** — `triage_history_screen`
- [x] **Triage Session Detail Screen** — `triage_session_detail_screen`

## Phase 7 — Provider & Claims

- [x] **Provider Search Screen** — `provider_search_screen`
- [x] **Provider Detail Screen** — `provider_detail_screen`
- [x] **Authorization Request Screen** — `authorization_request_screen`
- [x] **Claim Detail Screen** — `claim_detail_screen`

## Phase 8 — Sessions

- [x] **Create Session Screen** — `create_session_screen`
- [x] **Session Token Screen** — `session_token_screen`
- [x] **Session Detail Screen** — `session_detail_screen`
- [x] **Session Closed Screen** — `session_closed_screen`
- [x] **Session Expired Screen** — `session_expired_screen`

## Phase 9 — Notifications

- [x] **Notifications Screen** — `notifications_screen`
- [x] **Notification Detail Screen** — `notification_detail_screen`
- [x] **Notification Preferences Screen** — `notification_preferences_screen`
- [x] **Referral Notification Screen** — `referral_notification_screen`

## Phase 10 — Profile & Settings

- [x] **Profile Screen** — `profile_screen`
- [x] **Edit Profile Screen** — `edit_profile_screen`
- [x] **Change PIN Screen** — `change_pin_screen`
- [x] **Biometric Settings Screen** — `biometric_settings_screen`
- [x] **PIN / Biometric Confirm Screen** — `pin_biometric_confirm_screen`
- [x] **Active Sessions List Screen** — `active_sessions_list_screen`
- [x] **Caregiver Setup Screen** — `caregiver_setup_screen`
- [x] **Caregiver Management Screen** — `caregiver_management_screen`

## Phase 11 — Error & Edge-Case States

- [x] **Generic Error Screen** — `generic_error_screen`
- [x] **Offline Mode Screen** — `offline_mode_screen`
- [x] **Account Suspended Screen** — `account_suspended_screen`

## Health Records / Care Module

These are the screens that belong under the Health tab and the related care/session flow.

### Built

- `triage_consent_screen`
- `triage_chat_screen`
- `triage_result_screen`
- `triage_history_screen`
- `triage_session_detail_screen`
- `provider_search_screen`
- `provider_detail_screen`
- `authorization_request_screen`
- `claim_detail_screen`
- `create_session_screen`
- `session_token_screen`
- `session_detail_screen`
- `session_closed_screen`
- `session_expired_screen`
- `active_sessions_list_screen`

### Missing

- none

---

## Remaining User Screens

None

Priority notes:

- The remaining user settings and support screens are now complete.
- Error and edge-case screens are now complete as fallback states.
