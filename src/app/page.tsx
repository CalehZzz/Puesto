import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SiteNav } from "@/components/site-nav";

export default function HomePage() {
  return (
    <main className="flex-1">
      <SiteNav />

      {/* HERO — one composition, brand first */}
      <section className="relative mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-6xl items-end gap-10 px-5 pb-16 pt-6 md:grid-cols-[1.05fr_0.95fr] md:items-center md:px-8 md:pb-24">
        <div className="relative z-10">
          <p className="animate-rise font-heading text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl md:text-7xl">
            Puesto
          </p>
          <h1 className="animate-rise-delay-1 mt-4 max-w-xl font-heading text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-4xl">
            Tu tienda en línea en El Salvador, con dominio limpio desde el día uno.
          </h1>
          <p className="animate-rise-delay-2 mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            Wompi y Boxful ya van incluidos. Inventario, pedidos y páginas de producto listas para Google — sin pelearte con APIs.
          </p>
          <div className="animate-rise-delay-3 mt-8 flex flex-wrap items-center gap-3">
            <Button
              render={<Link href="/demo" />}
              size="lg"
              className="rounded-full bg-primary px-7 text-base font-extrabold text-primary-foreground hover:bg-[#ffd76a]"
            >
              Ver cómo se ve el alta
            </Button>
            <a
              href="#dominio"
              className="rounded-full border border-border px-6 py-2.5 text-sm font-semibold text-foreground/90 transition hover:bg-white/5"
            >
              Dominio tipo acta.sv
            </a>
          </div>
        </div>

        <div className="animate-floaty relative mx-auto w-full max-w-md md:max-w-none">
          <div className="pointer-events-none absolute -inset-8 rounded-[2rem] bg-[radial-gradient(circle_at_center,rgba(240,194,75,0.22),transparent_65%)]" />
          <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#0c182b]/70 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-md">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b6b]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#f0c24b]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#5ec8c0]/80" />
              <span className="ml-3 font-mono text-xs text-muted-foreground">acta.sv</span>
            </div>
            <div className="space-y-4 p-5">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="font-heading text-2xl font-bold tracking-tight">ACTA</p>
                  <p className="text-sm text-muted-foreground">Componentes · San Salvador</p>
                </div>
                <span className="rounded-full bg-gold-soft px-3 py-1 text-xs font-bold text-primary">
                  En vivo
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { n: "DRV8825", p: "$4.50" },
                  { n: "ESP32", p: "$7.25" },
                  { n: "OLED 0.96", p: "$3.90" },
                  { n: "Kit carro", p: "$18.00" },
                ].map((item) => (
                  <div
                    key={item.n}
                    className="rounded-xl border border-white/8 bg-white/[0.03] p-3"
                  >
                    <div className="mb-3 aspect-[4/3] rounded-lg bg-gradient-to-br from-[#1a2d48] to-[#0a1422]" />
                    <p className="text-sm font-semibold">{item.n}</p>
                    <p className="text-xs text-primary">{item.p}</p>
                    <p className="mt-1 truncate font-mono text-[10px] text-muted-foreground">
                      /p/{item.n.toLowerCase().replace(/\s+/g, "-")}--id
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como" className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          Cómo funciona
        </p>
        <h2 className="mt-3 max-w-2xl font-heading text-3xl font-bold tracking-tight md:text-4xl">
          Ellos venden. Vos cobrás y liquidás. La tienda ya nace lista.
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {[
            {
              t: "1. Nombre + dominio",
              d: "Elegís el nombre de la tienda y un dominio limpio (.com / .sv). No es un subdominio feo de la plataforma.",
            },
            {
              t: "2. Pagos y envíos",
              d: "Wompi y Boxful van con la plataforma. El merchant no configura API keys ni pelea con el banco el día uno.",
            },
            {
              t: "3. Inventario y Google",
              d: "Suben productos, controlan stock y cada ítem tiene URL crawlable para aparecer en búsquedas.",
            },
          ].map((step) => (
            <div key={step.t} className="border-t border-white/10 pt-5">
              <h3 className="font-heading text-xl font-bold">{step.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dominio */}
      <section id="dominio" className="relative overflow-hidden border-y border-white/10 bg-black/20">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:items-center md:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Dominio limpio
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight md:text-4xl">
              Como cuando probaste <span className="gold-sheen">acta.sv</span>
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground leading-relaxed">
              La gente sin dominio compra uno en el alta. Mientras propaga, hay un preview interno — pero la cara pública es el dominio de verdad.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0c182b]/80 p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Buscar dominio
            </p>
            <div className="mt-3 flex gap-2">
              <div className="flex-1 rounded-xl border border-white/10 bg-black/30 px-4 py-3 font-mono text-sm">
                acta<span className="text-primary">.sv</span>
              </div>
              <span className="rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground">
                Disponible
              </span>
            </div>
            <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
              <li className="flex justify-between border-b border-white/5 py-2">
                <span>acta.com</span>
                <span className="text-primary">Tomar</span>
              </li>
              <li className="flex justify-between border-b border-white/5 py-2">
                <span>acta.shop</span>
                <span className="text-primary">Tomar</span>
              </li>
              <li className="flex justify-between py-2">
                <span>actasv.com</span>
                <span className="text-primary">Tomar</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* SEO */}
      <section id="seo" className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Google</p>
        <h2 className="mt-3 max-w-2xl font-heading text-3xl font-bold tracking-tight md:text-4xl">
          Cada producto nace con link propio, sitemap y datos estructurados.
        </h2>
        <p className="mt-4 max-w-xl text-muted-foreground leading-relaxed">
          Misma lógica que PICO: URLs públicas `/p/slug--id/`, JSON-LD y fotos propias. El merchant no tiene que “hacer SEO”; el sistema lo genera al publicar.
        </p>
        <pre className="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-black/35 p-5 font-mono text-xs leading-relaxed text-[#9ad7d1] md:text-sm">
{`https://acta.sv/p/drv8825--WomsHEqcBP/
https://acta.sv/sitemap.xml

{
  "@type": "Product",
  "name": "DRV8825",
  "offers": { "price": "4.50", "priceCurrency": "USD" }
}`}
        </pre>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-6xl px-5 pb-24 md:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-primary/30 bg-gradient-to-br from-[#1a2a12] via-[#0f1a2c] to-[#08111f] px-8 py-12 md:px-12">
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
            Esto es solo un mock visual.
          </h2>
          <p className="mt-3 max-w-lg text-muted-foreground">
            Todavía no hay backend ni cuentas reales. Tocá el flujo de alta para sentir cómo se vería crear una tienda.
          </p>
          <Button
            render={<Link href="/demo" />}
            size="lg"
            className="mt-8 rounded-full bg-primary px-7 font-extrabold text-primary-foreground hover:bg-[#ffd76a]"
          >
            Abrir demo interactiva
          </Button>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-muted-foreground md:px-8">
        Puesto · mock de concepto · El Salvador · sin datos reales
      </footer>
    </main>
  );
}
