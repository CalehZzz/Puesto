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

El workflow `.github/workflows/pages.yml` exporta el sitio estático. En el repo: **Settings → Pages → Source → GitHub Actions**.

Build local del export:

```bash
npm run build:pages
```

## APIs para pruebas (cuenta plataforma, no del merchant)

Para salir del mock hacia sandbox real, necesitás credenciales de:

1. **Wompi (El Salvador)** — API pública + privada (sandbox), webhook secret; cobros a la cuenta de la plataforma.
2. **Boxful** — API key + secret (o token) de sandbox; crear guías, tracking, webhooks de estado.
3. **Registrar / DNS** — proveedor con API (p. ej. Cloudflare Registrar o similar) para comprar/apuntar `.com`/`.shop`; `.sv` suele ser manual o con partner.
4. **Banco / liquidaciones** — datos de cuenta destino del merchant (no es API al inicio; basta CLABE/cuenta para mock de payouts) + más adelante Wompi payouts o transferencia batch.
5. **Storage de medios** — S3-compatible o Cloudflare R2 (access key) para fotos de producto.
6. **Email transaccional** — Resend / Postmark / SES (API key) para pedidos y tracking.
7. **Postgres** — URL de conexión (Neon/Supabase/RDS) cuando deje de ser solo UI.

## Nota

Nombre **Puesto** y textos son de prueba. No hay pagos, dominios ni cuentas reales.
