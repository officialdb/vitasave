"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { publicApi } from "@/lib/api/endpoints";
import {
  PREVIEW_ADMISSIONS,
  PREVIEW_ALLERGIES,
  PREVIEW_ALLOCATIONS,
  PREVIEW_APPOINTMENTS,
  PREVIEW_BREAK_GLASS,
  PREVIEW_DIAGNOSES,
  PREVIEW_DOCUMENTS,
  PREVIEW_ENCOUNTERS,
  PREVIEW_INVENTORY,
  PREVIEW_INVOICES,
  PREVIEW_LAB_ORDERS,
  PREVIEW_ACCESS_LOGS,
  PREVIEW_PATIENTS,
  PREVIEW_PRESCRIPTIONS,
  PREVIEW_PROVIDERS,
  PREVIEW_REFERRALS,
  PREVIEW_SHARING_GRANTS,
  PREVIEW_VITALS,
} from "@/lib/preview/store";
import { resolveProviderCapabilities, type ProviderNavCapabilities } from "@/lib/rbac";
import type { ProviderRead, UserRead } from "@/types/api";
import type {
  AdmissionWardRecord,
  AllergyIntoleranceRecord,
  AppointmentItem,
  BreakGlassEvent,
  CareSessionAllocation,
  ClinicalPatient,
  ConditionDiagnosisRecord,
  EncounterRecord,
  ExtendedReferralRecord,
  ExternalAccessLog,
  LabOrderRecord,
  MedicalDocumentRecord,
  PharmacyInventoryItem,
  PrescriptionRecord,
  ProviderInvoice,
  ProviderWorkspaceConfig,
  RecordSharingGrant,
  StaffRole,
  VitalSignRecord,
} from "@/types/ehr";

interface ProviderWorkspaceState {
  user: UserRead;
  isPreviewMode: boolean;
  previewRecordsActive: boolean;
  enablePreviewRecords: () => void;
  networkProviders: ProviderRead[];
  facilityConfig: ProviderWorkspaceConfig;
  allFacilityConfigs: ProviderWorkspaceConfig[];
  activeStaffRole: StaffRole;
  capabilities: ProviderNavCapabilities;
  switchActiveFacility: (providerId: string) => void;
  updateFacilityConfig: (patch: Partial<ProviderWorkspaceConfig>) => void;
  setActiveStaffRole: (role: StaffRole) => void;
  patients: ClinicalPatient[];
  setPatients: React.Dispatch<React.SetStateAction<ClinicalPatient[]>>;
  allergies: AllergyIntoleranceRecord[];
  setAllergies: React.Dispatch<React.SetStateAction<AllergyIntoleranceRecord[]>>;
  vitals: VitalSignRecord[];
  setVitals: React.Dispatch<React.SetStateAction<VitalSignRecord[]>>;
  encounters: EncounterRecord[];
  setEncounters: React.Dispatch<React.SetStateAction<EncounterRecord[]>>;
  diagnoses: ConditionDiagnosisRecord[];
  setDiagnoses: React.Dispatch<React.SetStateAction<ConditionDiagnosisRecord[]>>;
  prescriptions: PrescriptionRecord[];
  setPrescriptions: React.Dispatch<React.SetStateAction<PrescriptionRecord[]>>;
  labOrders: LabOrderRecord[];
  setLabOrders: React.Dispatch<React.SetStateAction<LabOrderRecord[]>>;
  documents: MedicalDocumentRecord[];
  setDocuments: React.Dispatch<React.SetStateAction<MedicalDocumentRecord[]>>;
  sharingGrants: RecordSharingGrant[];
  setSharingGrants: React.Dispatch<React.SetStateAction<RecordSharingGrant[]>>;
  accessLogs: ExternalAccessLog[];
  setAccessLogs: React.Dispatch<React.SetStateAction<ExternalAccessLog[]>>;
  breakGlassEvents: BreakGlassEvent[];
  setBreakGlassEvents: React.Dispatch<React.SetStateAction<BreakGlassEvent[]>>;
  appointments: AppointmentItem[];
  setAppointments: React.Dispatch<React.SetStateAction<AppointmentItem[]>>;
  admissions: AdmissionWardRecord[];
  setAdmissions: React.Dispatch<React.SetStateAction<AdmissionWardRecord[]>>;
  inventory: PharmacyInventoryItem[];
  setInventory: React.Dispatch<React.SetStateAction<PharmacyInventoryItem[]>>;
  referrals: ExtendedReferralRecord[];
  setReferrals: React.Dispatch<React.SetStateAction<ExtendedReferralRecord[]>>;
  allocations: CareSessionAllocation[];
  setAllocations: React.Dispatch<React.SetStateAction<CareSessionAllocation[]>>;
  invoices: ProviderInvoice[];
  setInvoices: React.Dispatch<React.SetStateAction<ProviderInvoice[]>>;
}

const ProviderWorkspaceContext = createContext<ProviderWorkspaceState | null>(null);

export function ProviderWorkspaceProvider({
  user,
  isPreviewMode,
  children,
}: {
  user: UserRead;
  isPreviewMode: boolean;
  children: React.ReactNode;
}) {
  const [previewRecordsActive, setPreviewRecordsActive] = useState(isPreviewMode);
  const [networkProviders, setNetworkProviders] = useState<ProviderRead[]>([]);
  const [allFacilityConfigs, setAllFacilityConfigs] = useState<ProviderWorkspaceConfig[]>(
    PREVIEW_PROVIDERS,
  );
  const [activeProviderId, setActiveProviderId] = useState<string>(
    user.provider_id || PREVIEW_PROVIDERS[0].providerId,
  );
  const [activeStaffRole, setActiveStaffRole] = useState<StaffRole>(
    (["facility_admin", "clinician", "nurse", "lab_technician", "pharmacist", "billing_officer", "receptionist"].includes(
      user.role,
    )
      ? user.role
      : "facility_admin") as StaffRole,
  );

  // Stateful HMS & EHR stores (populated only when previewRecordsActive is true, or from live backend endpoints)
  const [patients, setPatients] = useState<ClinicalPatient[]>(isPreviewMode ? PREVIEW_PATIENTS : []);
  const [allergies, setAllergies] = useState<AllergyIntoleranceRecord[]>(
    isPreviewMode ? PREVIEW_ALLERGIES : [],
  );
  const [vitals, setVitals] = useState<VitalSignRecord[]>(isPreviewMode ? PREVIEW_VITALS : []);
  const [encounters, setEncounters] = useState<EncounterRecord[]>(
    isPreviewMode ? PREVIEW_ENCOUNTERS : [],
  );
  const [diagnoses, setDiagnoses] = useState<ConditionDiagnosisRecord[]>(
    isPreviewMode ? PREVIEW_DIAGNOSES : [],
  );
  const [prescriptions, setPrescriptions] = useState<PrescriptionRecord[]>(
    isPreviewMode ? PREVIEW_PRESCRIPTIONS : [],
  );
  const [labOrders, setLabOrders] = useState<LabOrderRecord[]>(
    isPreviewMode ? PREVIEW_LAB_ORDERS : [],
  );
  const [documents, setDocuments] = useState<MedicalDocumentRecord[]>(
    isPreviewMode ? PREVIEW_DOCUMENTS : [],
  );
  const [sharingGrants, setSharingGrants] = useState<RecordSharingGrant[]>(
    isPreviewMode ? PREVIEW_SHARING_GRANTS : [],
  );
  const [accessLogs, setAccessLogs] = useState<ExternalAccessLog[]>(
    isPreviewMode ? PREVIEW_ACCESS_LOGS : [],
  );
  const [breakGlassEvents, setBreakGlassEvents] = useState<BreakGlassEvent[]>(
    isPreviewMode ? PREVIEW_BREAK_GLASS : [],
  );
  const [appointments, setAppointments] = useState<AppointmentItem[]>(
    isPreviewMode ? PREVIEW_APPOINTMENTS : [],
  );
  const [admissions, setAdmissions] = useState<AdmissionWardRecord[]>(
    isPreviewMode ? PREVIEW_ADMISSIONS : [],
  );
  const [inventory, setInventory] = useState<PharmacyInventoryItem[]>(
    isPreviewMode ? PREVIEW_INVENTORY : [],
  );
  const [referrals, setReferrals] = useState<ExtendedReferralRecord[]>(
    isPreviewMode ? PREVIEW_REFERRALS : [],
  );
  const [allocations, setAllocations] = useState<CareSessionAllocation[]>(
    isPreviewMode ? PREVIEW_ALLOCATIONS : [],
  );
  const [invoices, setInvoices] = useState<ProviderInvoice[]>(isPreviewMode ? PREVIEW_INVOICES : []);

  useEffect(() => {
    publicApi
      .listProviders()
      .then((res) => setNetworkProviders(res.items || []))
      .catch(() => {
        // Backend may be offline in isolated preview mode; keep empty live network list cleanly
      });
  }, []);

  const enablePreviewRecords = useCallback(() => {
    setPreviewRecordsActive(true);
    setPatients(PREVIEW_PATIENTS);
    setAllergies(PREVIEW_ALLERGIES);
    setVitals(PREVIEW_VITALS);
    setEncounters(PREVIEW_ENCOUNTERS);
    setDiagnoses(PREVIEW_DIAGNOSES);
    setPrescriptions(PREVIEW_PRESCRIPTIONS);
    setLabOrders(PREVIEW_LAB_ORDERS);
    setDocuments(PREVIEW_DOCUMENTS);
    setSharingGrants(PREVIEW_SHARING_GRANTS);
    setAccessLogs(PREVIEW_ACCESS_LOGS);
    setBreakGlassEvents(PREVIEW_BREAK_GLASS);
    setAppointments(PREVIEW_APPOINTMENTS);
    setAdmissions(PREVIEW_ADMISSIONS);
    setInventory(PREVIEW_INVENTORY);
    setReferrals(PREVIEW_REFERRALS);
    setAllocations(PREVIEW_ALLOCATIONS);
    setInvoices(PREVIEW_INVOICES);
  }, []);

  const facilityConfig = useMemo(() => {
    return (
      allFacilityConfigs.find((f) => f.providerId === activeProviderId) ?? allFacilityConfigs[0]
    );
  }, [allFacilityConfigs, activeProviderId]);

  const switchActiveFacility = useCallback((providerId: string) => {
    setActiveProviderId(providerId);
  }, []);

  const updateFacilityConfig = useCallback(
    (patch: Partial<ProviderWorkspaceConfig>) => {
      setAllFacilityConfigs((prev) =>
        prev.map((cfg) =>
          cfg.providerId === facilityConfig.providerId ? { ...cfg, ...patch } : cfg,
        ),
      );
    },
    [facilityConfig.providerId],
  );

  const capabilities = useMemo(
    () => resolveProviderCapabilities(facilityConfig, activeStaffRole),
    [facilityConfig, activeStaffRole],
  );

  const value: ProviderWorkspaceState = {
    user,
    isPreviewMode: isPreviewMode || previewRecordsActive,
    previewRecordsActive,
    enablePreviewRecords,
    networkProviders,
    facilityConfig,
    allFacilityConfigs,
    activeStaffRole,
    capabilities,
    switchActiveFacility,
    updateFacilityConfig,
    setActiveStaffRole,
    patients,
    setPatients,
    allergies,
    setAllergies,
    vitals,
    setVitals,
    encounters,
    setEncounters,
    diagnoses,
    setDiagnoses,
    prescriptions,
    setPrescriptions,
    labOrders,
    setLabOrders,
    documents,
    setDocuments,
    sharingGrants,
    setSharingGrants,
    accessLogs,
    setAccessLogs,
    breakGlassEvents,
    setBreakGlassEvents,
    appointments,
    setAppointments,
    admissions,
    setAdmissions,
    inventory,
    setInventory,
    referrals,
    setReferrals,
    allocations,
    setAllocations,
    invoices,
    setInvoices,
  };

  return (
    <ProviderWorkspaceContext.Provider value={value}>
      {children}
    </ProviderWorkspaceContext.Provider>
  );
}

export function useProviderWorkspace() {
  const ctx = useContext(ProviderWorkspaceContext);
  if (!ctx) {
    throw new Error("useProviderWorkspace must be used within ProviderWorkspaceProvider");
  }
  return ctx;
}
