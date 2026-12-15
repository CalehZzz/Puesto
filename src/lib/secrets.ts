/**
 * Platform secrets for Puesto.
 * Values come from process.env (App Secrets / .env.local). Never log raw values.
 * On this VM and until the user fills App Secrets, every getter returns empty → mock mode.
 */

function read(name: string): string {
  const value = process.env[name];
  return typeof value === "string" ? value.trim() : "";
}

export const secrets = {
  supabase: {
    url: () => read("SUPABASE_URL"),
    anonKey: () => read("SUPABASE_ANON_KEY"),
    serviceRoleKey: () => read("SUPABASE_SERVICE_ROLE_KEY"),
  },
  wompi: {
    publicKey: () => read("WOMPI_PUBLIC_KEY"),
    privateKey: () => read("WOMPI_PRIVATE_KEY"),
    integritySecret: () => read("WOMPI_INTEGRITY_SECRET"),
    webhookSecret: () => read("WOMPI_WEBHOOK_SECRET"),
  },
  boxful: {
    apiKey: () => read("BOXFUL_API_KEY"),
    apiSecret: () => read("BOXFUL_API_SECRET"),
    webhookSecret: () => read("BOXFUL_WEBHOOK_SECRET"),
  },
  cloudflare: {
    apiToken: () => read("CLOUDFLARE_API_TOKEN"),
    accountId: () => read("CLOUDFLARE_ACCOUNT_ID"),
  },
  r2: {
    accessKeyId: () => read("R2_ACCESS_KEY_ID"),
    secretAccessKey: () => read("R2_SECRET_ACCESS_KEY"),
    bucket: () => read("R2_BUCKET"),
    endpoint: () => read("R2_ENDPOINT"),
  },
  email: {
    resendApiKey: () => read("RESEND_API_KEY"),
  },
} as const;

export type IntegrationId =
  | "supabase"
  | "wompi"
  | "boxful"
  | "cloudflare"
  | "r2"
  | "email";

/** Which integrations have enough secrets to leave mock mode (booleans only). */
export function integrationStatus(): Record<
  IntegrationId,
  { configured: boolean; missing: string[] }
> {
  const need = (pairs: [string, string][]) => {
    const missing = pairs.filter(([, v]) => !v).map(([k]) => k);
    return { configured: missing.length === 0, missing };
  };

  return {
    supabase: need([
      ["SUPABASE_URL", secrets.supabase.url()],
      ["SUPABASE_ANON_KEY", secrets.supabase.anonKey()],
      ["SUPABASE_SERVICE_ROLE_KEY", secrets.supabase.serviceRoleKey()],
    ]),
    wompi: need([
      ["WOMPI_PUBLIC_KEY", secrets.wompi.publicKey()],
      ["WOMPI_PRIVATE_KEY", secrets.wompi.privateKey()],
      ["WOMPI_INTEGRITY_SECRET", secrets.wompi.integritySecret()],
      ["WOMPI_WEBHOOK_SECRET", secrets.wompi.webhookSecret()],
    ]),
    boxful: need([
      ["BOXFUL_API_KEY", secrets.boxful.apiKey()],
      ["BOXFUL_API_SECRET", secrets.boxful.apiSecret()],
      ["BOXFUL_WEBHOOK_SECRET", secrets.boxful.webhookSecret()],
    ]),
    cloudflare: need([
      ["CLOUDFLARE_API_TOKEN", secrets.cloudflare.apiToken()],
      ["CLOUDFLARE_ACCOUNT_ID", secrets.cloudflare.accountId()],
    ]),
    r2: need([
      ["R2_ACCESS_KEY_ID", secrets.r2.accessKeyId()],
      ["R2_SECRET_ACCESS_KEY", secrets.r2.secretAccessKey()],
      ["R2_BUCKET", secrets.r2.bucket()],
      ["R2_ENDPOINT", secrets.r2.endpoint()],
    ]),
    email: need([["RESEND_API_KEY", secrets.email.resendApiKey()]]),
  };
}
