let counter = 0;

export function createClientId(prefix: string): string {
  counter += 1;
  if (typeof globalThis.crypto !== "undefined" && typeof globalThis.crypto.randomUUID === "function") {
    return `${prefix}-${globalThis.crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${counter}-${Date.now()}`;
}

export function createSampleBarcode(): string {
  counter += 1;
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const seq = String(100 + (counter % 900));
  return `SMP-${datePart}-${seq}`;
}
