import { describe, expect, it } from "vitest";

import { buildPatientFhirBundle } from "@/lib/fhir";
import {
  PREVIEW_ALLERGIES,
  PREVIEW_DIAGNOSES,
  PREVIEW_ENCOUNTERS,
  PREVIEW_LAB_ORDERS,
  PREVIEW_PATIENTS,
  PREVIEW_PRESCRIPTIONS,
  PREVIEW_VITALS,
} from "@/lib/preview/store";

describe("HL7 FHIR R4 interoperability mapping", () => {
  it("serializes a longitudinal patient bundle with origin provenance", () => {
    const patient = PREVIEW_PATIENTS[0];
    const bundle = buildPatientFhirBundle({
      patient,
      allergies: PREVIEW_ALLERGIES.filter((a) => a.patientId === patient.id),
      vitals: PREVIEW_VITALS.filter((v) => v.patientId === patient.id),
      encounters: PREVIEW_ENCOUNTERS.filter((e) => e.patientId === patient.id),
      diagnoses: PREVIEW_DIAGNOSES.filter((d) => d.patientId === patient.id),
      prescriptions: PREVIEW_PRESCRIPTIONS.filter((rx) => rx.patientId === patient.id),
      labOrders: PREVIEW_LAB_ORDERS.filter((l) => l.patientId === patient.id),
    });

    expect(bundle.resourceType).toBe("Bundle");
    expect(bundle.type).toBe("collection");
    expect(bundle.total).toBe(bundle.entry.length);
    expect(bundle.entry[0].resource.resourceType).toBe("Patient");

    const encounterEntries = bundle.entry.filter((e) => e.resource.resourceType === "Encounter");
    expect(encounterEntries.length).toBeGreaterThan(0);
    expect(
      (encounterEntries[0].resource as { serviceProvider: { reference: string } }).serviceProvider
        .reference,
    ).toContain("Organization/");
  });
});
