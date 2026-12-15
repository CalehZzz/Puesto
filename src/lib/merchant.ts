export type MerchantProfile = {
  email: string;
  storeName: string;
  domain: string;
  tld: ".com" | ".shop" | ".sv";
  bank: string;
  accountLast4: string;
  /** 0 nombre, 1 dominio, 2 banco, 3 listo */
  step: 0 | 1 | 2 | 3;
};

export const MERCHANT_KEY = "puesto_merchant_v1";

export const STORE_SUGGESTIONS = [
  "ACTA",
  "Mi Tienda",
  "Café Local",
  "Moda SV",
  "Tech Shop",
] as const;

export const BANKS = [
  "BAC Credomatic",
  "Banco Agrícola",
  "Cuscatlán",
  "Davivienda",
  "Promérica",
  "Otro",
] as const;

export const TLDS = [".com", ".shop", ".sv"] as const;

export function emptyMerchant(email: string): MerchantProfile {
  return {
    email,
    storeName: "",
    domain: "",
    tld: ".com",
    bank: "",
    accountLast4: "",
    step: 0,
  };
}

export function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 24);
}

export function loadMerchant(): MerchantProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(MERCHANT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as MerchantProfile;
  } catch {
    return null;
  }
}

export function saveMerchant(profile: MerchantProfile) {
  localStorage.setItem(MERCHANT_KEY, JSON.stringify(profile));
}

export function clearMerchant() {
  localStorage.removeItem(MERCHANT_KEY);
}
