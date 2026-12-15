# Puesto (mock)

Mock visual de una plataforma para crear tiendas en línea en El Salvador: dominio limpio, Wompi/Boxful sin que el merchant configure APIs, inventario y SEO de productos.

## Demo en vivo

https://calehzzz.github.io/Puesto/

## Correr local

```bash
npm install
npm run dev -- -H 127.0.0.1 -p 3847
```

Abrí [http://127.0.0.1:3847](http://127.0.0.1:3847).

- `/` — landing del concepto
- `/demo` — flujo interactivo de alta (solo UI, sin backend)

## GitHub Pages

Live: https://calehzzz.github.io/Puesto/

```bash
npm run build:pages   # genera out/ con basePath /Puesto
```

El workflow `.github/workflows/pages.yml` también despliega en push a `main`.

## Secretos (App Secrets)

Pegá los valores en el formulario seguro de Cursor / [App Secrets](https://cursor.com/dashboard/apps/security/secrets). No los mandes por chat.

| Variable | Dónde sacarla |
|----------|----------------|
| `SUPABASE_URL` | Supabase → Project Settings → API → Project URL |
| `SUPABASE_ANON_KEY` | mismo panel → `anon` `public` |
| `SUPABASE_SERVICE_ROLE_KEY` | mismo panel → `service_role` (nunca en el browser) |
| `WOMPI_PUBLIC_KEY` | Wompi SV sandbox → llave pública `pub_test_…` |
| `WOMPI_PRIVATE_KEY` | Wompi → llave privada `prv_test_…` |
| `WOMPI_INTEGRITY_SECRET` | Wompi → secreto de integridad / eventos |
| `WOMPI_WEBHOOK_SECRET` | el secret que configures en el webhook de Wompi |
| `BOXFUL_API_KEY` | Boxful panel → API key sandbox |
| `BOXFUL_API_SECRET` | Boxful → API secret / token companion |
| `BOXFUL_WEBHOOK_SECRET` | secret del webhook de estados Boxful |
| `CLOUDFLARE_API_TOKEN` | Cloudflare → My Profile → API Tokens (Zone DNS + R2 si aplica) |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare → overview del account |
| `R2_ACCESS_KEY_ID` | R2 → Manage R2 API Tokens |
| `R2_SECRET_ACCESS_KEY` | mismo token R2 |
| `R2_BUCKET` | nombre del bucket (ej. `puesto-media`) |
| `R2_ENDPOINT` | `https://<ACCOUNT_ID>.r2.cloudflarestorage.com` |
| `RESEND_API_KEY` | Resend → API Keys (`re_…`) |

Estado (sin revelar valores): `GET /api/integrations/status` en el host con server (no en GitHub Pages estático).

Liquidaciones al merchant: al inicio solo cuenta bancaria; payouts Wompi después.

## Nota

Nombre **Puesto** y textos son de prueba. No hay pagos, dominios ni cuentas reales.
