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

## APIs para pruebas (cuenta de la plataforma)

Prioridad para sandbox:

| # | Servicio | Qué pedir |
|---|----------|-----------|
| 1 | **Wompi SV** | llaves pública + privada sandbox, webhook secret |
| 2 | **Boxful** | API key/token sandbox + URL de webhooks |
| 3 | **DNS / dominios** | Cloudflare (o similar) API token; `.sv` casi siempre manual |
| 4 | **Object storage** | R2/S3 access key (fotos de producto) |
| 5 | **Email** | Resend/Postmark/SES API key |
| 6 | **Postgres** | connection URL (Neon/Supabase/etc.) |

Liquidaciones al merchant: al inicio basta cuenta bancaria (no API); payouts Wompi después.

## Nota

Nombre **Puesto** y textos son de prueba. No hay pagos, dominios ni cuentas reales.
