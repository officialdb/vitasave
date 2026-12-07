import type {
  AllergyIntoleranceRecord,
  ClinicalPatient,
  ConditionDiagnosisRecord,
  EncounterRecord,
  LabOrderRecord,
  PrescriptionRecord,
  VitalSignRecord,
} from "@/types/ehr";

/**
 * HL7 FHIR R4 resource serialization helpers.
 * Preserves origin-provider provenance, identifiers, and clinical statuses for interoperability.
 */

export function toFhirPatient(patient: ClinicalPatient) {
  return {
    resourceType: "Patient",
    id: patient.id,
    identifier: [
      {
        use: "official",
        system: "urn:vitasave:mrn",
        value: patient.mrn,
      },
      ...(patient.vitasaveUserId
        ? [
            {
              use: "secondary",
              system: "urn:vitasave:patient-account",
              value: patient.vitasaveUserId,
            },
          ]
        : []),
    ],
    name: [{ use: "official", text: patient.fullName }],
    gender: patient.sex,
    birthDate: patient.dateOfBirth,
    telecom: [
      { system: "phone", value: patient.phone, use: "mobile" },
      ...(patient.email ? [{ system: "email", value: patient.email }] : []),
    ],
    address: [{ text: patient.address }],
    contact: [
      {
        relationship: [{ text: patient.emergencyContact.relationship }],
        name: { text: patient.emergencyContact.name },
        telecom: [{ system: "phone", value: patient.emergencyContact.phone }],
      },
    ],
    managingOrganization: {
      reference: `Organization/${patient.originProviderId}`,
    },
  };
}

export function toFhirEncounter(encounter: EncounterRecord) {
  return {
    resourceType: "Encounter",
    id: encounter.id,
    status: encounter.status === "amended" ? "finished" : encounter.status,
    class: {
      system: "http://terminology.hl7.org/CodeSystem/v3-ActCode",
      code: encounter.encounterClass.toUpperCase(),
    },
    subject: { reference: `Patient/${encounter.patientId}` },
    serviceProvider: {
      reference: `Organization/${encounter.provenance.originProviderId}`,
      display: encounter.provenance.originProviderName,
    },
    period: {
      start: encounter.startedAt,
      ...(encounter.endedAt ? { end: encounter.endedAt } : {}),
    },
    reasonCode: [{ text: encounter.chiefComplaint }],
  };
}

export function toFhirAllergyIntolerance(allergy: AllergyIntoleranceRecord) {
  return {
    resourceType: "AllergyIntolerance",
    id: allergy.id,
    clinicalStatus: {
      coding: [
        {
          system: "http://terminology.hl7.org/CodeSystem/allergyintolerance-clinical",
          code: allergy.clinicalStatus,
        },
      ],
    },
    category: [allergy.category],
    criticality: allergy.severity === "severe" ? "high" : "low",
    code: { text: allergy.substance },
    patient: { reference: `Patient/${allergy.patientId}` },
    reaction: [{ manifestation: [{ text: allergy.reaction }], severity: allergy.severity }],
    recorder: { display: `${allergy.provenance.authorName} (${allergy.provenance.originProviderName})` },
  };
}

export function toFhirCondition(condition: ConditionDiagnosisRecord) {
  return {
    resourceType: "Condition",
    id: condition.id,
    clinicalStatus: {
      coding: [
        {
          system: "http://terminology.hl7.org/CodeSystem/condition-clinical",
          code: condition.clinicalStatus,
        },
      ],
    },
    verificationStatus: {
      coding: [
        {
          system: "http://terminology.hl7.org/CodeSystem/condition-ver-status",
          code: condition.verificationStatus,
        },
      ],
    },
    code: {
      coding: [
        {
          system: "http://hl7.org/fhir/sid/icd-10",
          code: condition.icd10Code,
          display: condition.display,
        },
      ],
      text: condition.display,
    },
    subject: { reference: `Patient/${condition.patientId}` },
    encounter: { reference: `Encounter/${condition.encounterId}` },
  };
}

export function toFhirVitalObservation(vital: VitalSignRecord) {
  return {
    resourceType: "Observation",
    id: vital.id,
    status: "final",
    category: [
      {
        coding: [
          {
            system: "http://terminology.hl7.org/CodeSystem/observation-category",
            code: "vital-signs",
          },
        ],
      },
    ],
    code: { text: "Vital signs panel" },
    subject: { reference: `Patient/${vital.patientId}` },
    effectiveDateTime: vital.recordedAt,
    component: [
      { code: { text: "Systolic blood pressure" }, valueQuantity: { value: vital.systolicMmHg, unit: "mmHg" } },
      { code: { text: "Diastolic blood pressure" }, valueQuantity: { value: vital.diastolicMmHg, unit: "mmHg" } },
      { code: { text: "Heart rate" }, valueQuantity: { value: vital.heartRateBpm, unit: "beats/min" } },
      { code: { text: "Body temperature" }, valueQuantity: { value: vital.temperatureC, unit: "Cel" } },
      { code: { text: "Oxygen saturation" }, valueQuantity: { value: vital.spo2Percent, unit: "%" } },
    ],
  };
}

export function toFhirMedicationRequest(rx: PrescriptionRecord) {
  return {
    resourceType: "MedicationRequest",
    id: rx.id,
    status: rx.status === "dispensed" ? "completed" : "active",
    intent: "order",
    medicationCodeableConcept: { text: rx.medicationName },
    subject: { reference: `Patient/${rx.patientId}` },
    encounter: { reference: `Encounter/${rx.encounterId}` },
    requester: { display: `${rx.provenance.authorName} (${rx.provenance.originProviderName})` },
    dosageInstruction: [{ text: `${rx.dosage}, ${rx.frequency} for ${rx.durationDays} days` }],
    dispenseRequest: {
      quantity: { value: rx.quantityPrescribed, unit: "units" },
    },
  };
}

export function toFhirDiagnosticReport(order: LabOrderRecord) {
  return {
    resourceType: "DiagnosticReport",
    id: order.id,
    status: order.status === "approved" ? "final" : "preliminary",
    code: {
      coding: [{ system: "urn:vitasave:lab-test", code: order.testCode, display: order.testName }],
      text: order.testName,
    },
    subject: { reference: `Patient/${order.patientId}` },
    encounter: { reference: `Encounter/${order.encounterId}` },
    issued: order.approvedAt ?? order.provenance.createdAt,
    conclusion: order.resultSummary ?? "Pending laboratory approval",
  };
}

export function buildPatientFhirBundle(params: {
  patient: ClinicalPatient;
  allergies: AllergyIntoleranceRecord[];
  vitals: VitalSignRecord[];
  encounters: EncounterRecord[];
  diagnoses: ConditionDiagnosisRecord[];
  prescriptions: PrescriptionRecord[];
  labOrders: LabOrderRecord[];
}) {
  const resources = [
    toFhirPatient(params.patient),
    ...params.allergies.map(toFhirAllergyIntolerance),
    ...params.vitals.map(toFhirVitalObservation),
    ...params.encounters.map(toFhirEncounter),
    ...params.diagnoses.map(toFhirCondition),
    ...params.prescriptions.map(toFhirMedicationRequest),
    ...params.labOrders.map(toFhirDiagnosticReport),
  ];

  return {
    resourceType: "Bundle",
    type: "collection",
    timestamp: new Date().toISOString(),
    total: resources.length,
    entry: resources.map((resource) => ({
      fullUrl: `urn:uuid:${resource.id}`,
      resource,
    })),
  };
}
