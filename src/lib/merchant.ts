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

/** Local demo accounts (browser only). Real auth uses Supabase when the API is up. */
const ACCOUNTS_KEY = "puesto_accounts_v1";

export function registerLocalAccount(email: string, password: string): { ok: true } | { ok: false; message: string } {
  const normalized = email.trim().toLowerCase();
  if (!normalized || password.length < 6) {
    return { ok: false, message: "Usá correo y contraseña de al menos 6 caracteres" };
  }
  const accounts = readAccounts();
  if (accounts[normalized]) {
    return { ok: false, message: "Ese correo ya tiene cuenta. Tocá «Ya tengo cuenta»." };
  }
  accounts[normalized] = password;
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  return { ok: true };
}

export function loginLocalAccount(email: string, password: string): { ok: true } | { ok: false; message: string } {
  const normalized = email.trim().toLowerCase();
  const accounts = readAccounts();
  if (!accounts[normalized] || accounts[normalized] !== password) {
    return { ok: false, message: "Correo o contraseña incorrectos" };
  }
  return { ok: true };
}

function readAccounts(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "{}") as Record<string, string>;
  } catch {
    return {};
  }
}

export type DomainHit = { domain: string; available: boolean; reason?: string };

/** Client-side availability (no prices shown). Used on GitHub Pages / when API is down. */
export function checkDomainsLocal(slug: string, tld: string): DomainHit[] {
  const clean = tld.replace(/^\./, "");
  const domain = `${slug}.${clean}`;
  if (clean === "sv") {
    return [{ domain, available: true, reason: "manual_sv" }];
  }
  const taken = slug.endsWith("x") || slug.length < 3;
  return [{ domain, available: !taken }];
}
