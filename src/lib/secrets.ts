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
    /** Wompi SV: App ID (= OAuth client_id) */
    appId: () => read("WOMPI_APP_ID"),
    /** Wompi SV: API Secret (= OAuth client_secret; also HMAC for webhooks) */
    apiSecret: () => read("WOMPI_API_SECRET"),
  },
  boxful: {
    /** Many Boxful test portals issue email + password, not classic API keys. */
    email: () => read("BOXFUL_EMAIL"),
    password: () => read("BOXFUL_PASSWORD"),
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
  hostinger: {
    apiToken: () => read("HOSTINGER_API_TOKEN"),
  },
} as const;

export type IntegrationId =
  | "supabase"
  | "wompi"
  | "boxful"
  | "cloudflare"
  | "r2"
  | "email"
  | "hostinger";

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
      ["WOMPI_APP_ID", secrets.wompi.appId()],
      ["WOMPI_API_SECRET", secrets.wompi.apiSecret()],
    ]),
    boxful: need([
      ["BOXFUL_EMAIL", secrets.boxful.email()],
      ["BOXFUL_PASSWORD", secrets.boxful.password()],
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
    hostinger: need([["HOSTINGER_API_TOKEN", secrets.hostinger.apiToken()]]),
  };
}
