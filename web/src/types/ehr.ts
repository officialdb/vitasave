/**
 * Domain types for VitaSave HMS / Full EHR Portal (HL7 FHIR R4 aligned)
 * and extended Internal Admin Portal workflows.
 */

export type ProviderType = "hospital" | "clinic" | "laboratory" | "pharmacy";

export type StaffRole =
  | "facility_admin"
  | "clinician"
  | "nurse"
  | "lab_technician"
  | "pharmacist"
  | "billing_officer"
  | "receptionist";

export interface FacilityBranch {
  id: string;
  providerId: string;
  name: string;
  code: string;
  address: string;
  city: string;
  state: string;
  phone: string;
  operatingHours: string;
  isPrimary: boolean;
  isActive: boolean;
}

export interface DepartmentUnit {
  id: string;
  providerId: string;
  branchId: string;
  name: string;
  unitType:
    | "general_outpatient"
    | "emergency"
    | "cardiology"
    | "pediatrics"
    | "internal_laboratory"
    | "internal_pharmacy"
    | "radiology"
    | "inpatient_ward"
    | "billing";
  operatesInternally: boolean;
  headOfUnit: string;
  isActive: boolean;
}

export interface StaffMember {
  id: string;
  providerId: string;
  branchId: string;
  departmentId: string;
  fullName: string;
  email: string;
  role: StaffRole;
  regulatoryBody: "MDCN" | "NMCN" | "PCN" | "MLSCN" | "Admin";
  licenseNumber: string;
  credentialStatus: "verified" | "pending" | "expired";
  isActive: boolean;
}

export interface ServiceCatalogueItem {
  id: string;
  providerId: string;
  code: string;
  name: string;
  category: "consultation" | "laboratory" | "imaging" | "pharmacy" | "procedure" | "admission";
  departmentName: string;
  unitPriceCents: number;
  currencyCode: string;
  vitasaveEligible: boolean;
  isActive: boolean;
}

export interface ProviderWorkspaceConfig {
  providerId: string;
  providerName: string;
  providerType: ProviderType;
  ownershipModel: "independent" | "network_group";
  hasInternalLab: boolean;
  hasInternalPharmacy: boolean;
  hasInpatientBeds: boolean;
  verificationStatus: "verified" | "pending_review" | "suspended";
  operatingHoursSummary: string;
  branches: FacilityBranch[];
  departments: DepartmentUnit[];
  staff: StaffMember[];
  services: ServiceCatalogueItem[];
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface ConsentPreferences {
  ndpaLawfulBasis: "explicit_consent" | "vital_interests" | "healthcare_provision";
  allowNetworkSharingWithApproval: boolean;
  allowCaregiverFinancialApproval: boolean;
  allowSmsReminders: boolean;
  updatedAt: string;
}

export interface ClinicalPatient {
  id: string;
  mrn: string;
  vitasaveUserId: string | null;
  accountLinkStatus: "linked" | "unlinked_walkin" | "pending_match";
  fullName: string;
  dateOfBirth: string;
  sex: "female" | "male" | "other";
  bloodGroup: string;
  genotype: string;
  phone: string;
  email: string | null;
  address: string;
  emergencyContact: EmergencyContact;
  maskedNationalIdLast4: string | null;
  consentPreferences: ConsentPreferences;
  potentialDuplicateIds: string[];
  originProviderId: string;
  createdAt: string;
}

export interface RecordProvenance {
  originProviderId: string;
  originProviderName: string;
  facilityBranchName: string;
  authorId: string;
  authorName: string;
  authorRole: string;
  createdAt: string;
  updatedAt: string;
  signedAt: string | null;
  signedBy: string | null;
  isSigned: boolean;
}

export interface RecordAmendment {
  id: string;
  amendedAt: string;
  amendedBy: string;
  reason: string;
  previousSummary: string;
  amendedSummary: string;
}

export interface AllergyIntoleranceRecord {
  id: string;
  patientId: string;
  substance: string;
  category: "medication" | "food" | "environment";
  reaction: string;
  severity: "mild" | "moderate" | "severe";
  clinicalStatus: "active" | "resolved";
  provenance: RecordProvenance;
}

export interface VitalSignRecord {
  id: string;
  patientId: string;
  encounterId: string | null;
  recordedAt: string;
  systolicMmHg: number;
  diastolicMmHg: number;
  heartRateBpm: number;
  temperatureC: number;
  respiratoryRate: number;
  spo2Percent: number;
  weightKg: number;
  provenance: RecordProvenance;
}

export interface ConditionDiagnosisRecord {
  id: string;
  patientId: string;
  encounterId: string;
  icd10Code: string;
  display: string;
  clinicalStatus: "active" | "remission" | "resolved";
  verificationStatus: "provisional" | "confirmed";
  notes: string;
  provenance: RecordProvenance;
}

export interface EncounterRecord {
  id: string;
  patientId: string;
  encounterClass: "outpatient" | "emergency" | "inpatient" | "telehealth";
  chiefComplaint: string;
  clinicalNotes: string;
  treatmentPlan: string;
  followUpInstruction: string;
  status: "in-progress" | "finished" | "amended";
  startedAt: string;
  endedAt: string | null;
  careSessionId: string | null;
  amendments: RecordAmendment[];
  provenance: RecordProvenance;
}

export interface PrescriptionRecord {
  id: string;
  patientId: string;
  encounterId: string;
  medicationName: string;
  dosage: string;
  frequency: string;
  durationDays: number;
  quantityPrescribed: number;
  quantityDispensed: number;
  status: "ordered" | "validated" | "partially_dispensed" | "dispensed" | "referred_external";
  fulfilmentChannel: "internal_pharmacy" | "external_pharmacy";
  externalPharmacyName: string | null;
  provenance: RecordProvenance;
}

export interface LabOrderRecord {
  id: string;
  patientId: string;
  encounterId: string;
  testCode: string;
  testName: string;
  priority: "routine" | "urgent" | "stat";
  sampleType: string;
  sampleBarcode: string | null;
  assignedTechnician: string | null;
  status: "ordered" | "sample_collected" | "processing" | "pending_approval" | "approved" | "referred_external";
  fulfilmentChannel: "internal_lab" | "external_lab";
  resultSummary: string | null;
  referenceRange: string | null;
  abnormalFlag: "normal" | "high" | "low" | "critical" | null;
  reportUrl: string | null;
  approvedBy: string | null;
  approvedAt: string | null;
  provenance: RecordProvenance;
}

export interface ImagingOrderRecord {
  id: string;
  patientId: string;
  encounterId: string;
  modality: "X-Ray" | "Ultrasound" | "CT" | "MRI" | "ECG";
  studyDescription: string;
  status: "requested" | "scheduled" | "reported";
  reportFindings: string | null;
  provenance: RecordProvenance;
}

export interface ProcedureRecord {
  id: string;
  patientId: string;
  encounterId: string;
  procedureName: string;
  cptOrLocalCode: string;
  outcomeSummary: string;
  performedAt: string;
  provenance: RecordProvenance;
}

export interface ImmunizationRecord {
  id: string;
  patientId: string;
  vaccineName: string;
  doseNumber: number;
  lotNumber: string;
  administeredAt: string;
  provenance: RecordProvenance;
}

export interface MedicalDocumentRecord {
  id: string;
  patientId: string;
  title: string;
  category: "discharge_summary" | "lab_report" | "imaging_report" | "external_report" | "consent_form";
  fileName: string;
  uploadedBy: string;
  sourceLabel: string;
  verificationStatus: "verified_origin" | "unverified_external" | "verified_external";
  createdAt: string;
  provenance: RecordProvenance;
}

export type RecordCategory =
  | "demographics"
  | "allergies"
  | "vitals"
  | "encounters"
  | "diagnoses"
  | "prescriptions"
  | "lab_results"
  | "imaging"
  | "documents";

export interface RecordSharingGrant {
  id: string;
  patientId: string;
  patientName: string;
  originProviderId: string;
  originProviderName: string;
  targetProviderId: string;
  targetProviderName: string;
  allowedCategories: RecordCategory[];
  patientConsentStatus: "granted" | "pending" | "revoked";
  providerApprovalStatus: "approved" | "pending" | "rejected" | "revoked";
  expiresAt: string;
  purpose: string;
  createdAt: string;
}

export interface ExternalAccessLog {
  id: string;
  patientId: string;
  actorName: string;
  actorProviderName: string;
  action: "view_record" | "export_fhir" | "download_document" | "break_glass_access";
  recordCategory: RecordCategory | "full_chart";
  originProviderName: string;
  accessType: "authorized_share" | "break_glass";
  reason: string | null;
  accessedAt: string;
}

export interface BreakGlassEvent {
  id: string;
  patientId: string;
  patientName: string;
  providerId: string;
  providerName: string;
  clinicianName: string;
  clinicalJustification: string;
  grantedAt: string;
  expiresAt: string;
  status: "active" | "expired" | "reviewed";
  reviewedByCompliance: string | null;
}

export interface AppointmentItem {
  id: string;
  patientId: string;
  patientName: string;
  mrn: string;
  visitType: "scheduled" | "walk_in" | "follow_up";
  departmentName: string;
  assignedClinician: string;
  scheduledTime: string;
  status: "scheduled" | "checked_in" | "triage_queue" | "in_consultation" | "completed" | "no_show";
  careSessionToken: string | null;
}

export interface AdmissionWardRecord {
  id: string;
  patientId: string;
  patientName: string;
  mrn: string;
  wardName: string;
  bedNumber: string;
  attendingClinician: string;
  admittedAt: string;
  dischargePlannedAt: string | null;
  status: "admitted" | "transfer_pending" | "discharged";
  transferNotes: string | null;
}

export interface PharmacyInventoryItem {
  id: string;
  medicationName: string;
  strengthForm: string;
  batchNumber: string;
  expiryDate: string;
  stockQuantity: number;
  reorderThreshold: number;
  unitPriceCents: number;
}

export interface ExtendedReferralRecord {
  id: string;
  patientId: string;
  patientName: string;
  referralCategory: "vitasave_network" | "external_provider";
  fromProviderId: string;
  fromProviderName: string;
  toProviderId: string | null;
  toProviderName: string;
  externalContactPhone: string | null;
  externalAddress: string | null;
  requestedService: string;
  reason: string;
  encounterId: string | null;
  careSessionId: string | null;
  sharedGrantId: string | null;
  patientAuthorizationStatus: "authorized" | "pending" | "not_applicable";
  status: "pending" | "accepted" | "in_progress" | "completed" | "declined";
  externalReportName: string | null;
  externalReportUploader: string | null;
  externalReportVerification: "pending_review" | "verified" | "unverified" | null;
  createdAt: string;
}

export interface CareSessionAllocation {
  careSessionId: string;
  tokenCode: string;
  tokenExpiresAt: string;
  patientName: string;
  patientId: string;
  providerId: string;
  providerName: string;
  authorizedAllocationCents: number;
  claimedCents: number;
  remainingCents: number;
  priorClaimSettled: boolean;
  freshApprovalRequiredForNextClaim: boolean;
  sessionStatus: "active" | "closed" | "expired";
}

export interface ProviderInvoice {
  id: string;
  invoiceNumber: string;
  patientId: string;
  patientName: string;
  payerChannel: "vitasave_care_session" | "external_self_pay";
  careSessionId: string | null;
  lineItems: Array<{
    description: string;
    quantity: number;
    unitPriceCents: number;
    totalCents: number;
  }>;
  totalCents: number;
  paidCents: number;
  outstandingCents: number;
  status: "draft" | "issued" | "partially_paid" | "settled";
  issuedAt: string;
}

export interface ImmutableLedgerEntry {
  id: string;
  entryReference: string;
  entryType: "wallet_topup" | "escrow_reserve" | "claim_settlement" | "unused_refund" | "platform_fee";
  debitAccount: string;
  creditAccount: string;
  amountCents: number;
  currencyCode: string;
  referenceId: string;
  createdAt: string;
  checksumHash: string;
}

export interface RiskAlert {
  id: string;
  severity: "high" | "medium" | "low";
  category: "claim_anomaly" | "break_glass_review" | "duplicate_identity" | "session_velocity";
  subjectLabel: string;
  description: string;
  status: "open" | "investigating" | "resolved";
  detectedAt: string;
}

export interface AdminStaffMember {
  id: string;
  fullName: string;
  email: string;
  role: "super_admin" | "operations_admin" | "finance_approver" | "compliance_officer" | "provider_verifier" | "support_agent";
  requiresDualApprovalForFinance: boolean;
  canAccessClinicalInvestigations: boolean;
  isActive: boolean;
}
