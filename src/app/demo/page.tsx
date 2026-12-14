"use client";

import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

type Step = 0 | 1 | 2 | 3;

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 24);
}

export default function DemoPage() {
  const [step, setStep] = useState<Step>(0);
  const [name, setName] = useState("ACTA");
  const [tld, setTld] = useState<".sv" | ".com" | ".shop">(".sv");
  const [connected, setConnected] = useState({ wompi: false, boxful: false, bank: false });
  const [, startTransition] = useTransition();

  const slug = useMemo(() => slugify(name) || "tienda", [name]);
  const domain = `${slug}${tld}`;

  function go(next: Step) {
    startTransition(() => setStep(next));
  }

  return (
    <main className="mx-auto flex min-h-full w-full max-w-5xl flex-1 flex-col px-5 py-8 md:px-8">
      <div className="mb-8 flex items-center justify-between gap-4">
        <Link href="/" className="font-heading text-xl font-extrabold tracking-tight">
          Puesto
        </Link>
        <Badge variant="secondary" className="rounded-full bg-gold-soft text-primary border-0">
          Demo · sin backend
        </Badge>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {["Nombre", "Dominio", "Conexiones", "Listo"].map((label, i) => {
          const active = step === i;
          const done = step > i;
          return (
            <button
              key={label}
              type="button"
              onClick={() => go(i as Step)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                active
                  ? "bg-primary text-primary-foreground"
                  : done
                    ? "bg-white/10 text-foreground"
                    : "bg-white/5 text-muted-foreground"
              }`}
            >
              {i + 1}. {label}
            </button>
          );
        })}
      </div>

      <div className="grid flex-1 gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[1.5rem] border border-white/10 bg-[#0c182b]/75 p-6 md:p-8">
          {step === 0 && (
            <div className="animate-rise space-y-5">
              <h1 className="font-heading text-3xl font-bold tracking-tight">
                ¿Cómo se llama tu tienda?
              </h1>
              <p className="text-muted-foreground">
                Este nombre se usa en la marca, facturas y sugerencias de dominio.
              </p>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12 rounded-xl border-white/15 bg-black/25 text-lg"
                placeholder="Nombre de la tienda"
              />
              <Button
                onClick={() => go(1)}
                className="rounded-full bg-primary px-6 font-bold text-primary-foreground hover:bg-[#ffd76a]"
              >
                Seguir
              </Button>
            </div>
          )}

          {step === 1 && (
            <div className="animate-rise space-y-5">
              <h1 className="font-heading text-3xl font-bold tracking-tight">
                Elegí un dominio limpio
              </h1>
              <p className="text-muted-foreground">
                No es {slug}.puesto.app. Es un dominio de verdad para tu marca.
              </p>
              <div className="flex flex-wrap gap-2">
                {([".sv", ".com", ".shop"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setTld(opt)}
                    className={`rounded-full px-4 py-2 text-sm font-bold ${
                      tld === opt
                        ? "bg-primary text-primary-foreground"
                        : "border border-white/15 text-muted-foreground"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                <p className="font-mono text-2xl font-bold tracking-tight">
                  {slug}
                  <span className="text-primary">{tld}</span>
                </p>
                <p className="mt-2 text-sm text-[#7ddea8]">Disponible · se configura al publicar</p>
              </div>
              <div className="flex gap-3">
                <Button variant="secondary" onClick={() => go(0)} className="rounded-full">
                  Atrás
                </Button>
                <Button
                  onClick={() => go(2)}
                  className="rounded-full bg-primary px-6 font-bold text-primary-foreground hover:bg-[#ffd76a]"
                >
                  Reservar {domain}
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-rise space-y-5">
              <h1 className="font-heading text-3xl font-bold tracking-tight">
                Conexiones (vos las traés)
              </h1>
              <p className="text-muted-foreground">
                En el producto real, el merchant no arma Wompi ni Boxful. La plataforma cobra y liquida; Boxful genera guías con tu API.
              </p>
              {(
                [
                  ["wompi", "Wompi (cobros con tarjeta)", "Pagos entran a la cuenta de la plataforma"],
                  ["boxful", "Boxful (guías automáticas)", "Usás tu API; la tienda solo ve el tracking"],
                  ["bank", "Cuenta bancaria del merchant", "Ahí les depositás liquidaciones / contraentrega"],
                ] as const
              ).map(([key, title, hint]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() =>
                    setConnected((c) => ({ ...c, [key]: !c[key as keyof typeof c] }))
                  }
                  className={`flex w-full items-start justify-between gap-4 rounded-2xl border px-4 py-4 text-left transition ${
                    connected[key]
                      ? "border-primary/50 bg-gold-soft"
                      : "border-white/10 bg-black/20 hover:bg-white/5"
                  }`}
                >
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{hint}</p>
                  </div>
                  <span
                    className={`mt-1 rounded-full px-3 py-1 text-xs font-bold ${
                      connected[key]
                        ? "bg-primary text-primary-foreground"
                        : "bg-white/10 text-muted-foreground"
                    }`}
                  >
                    {connected[key] ? "Listo" : "Vincular"}
                  </span>
                </button>
              ))}
              <div className="flex gap-3">
                <Button variant="secondary" onClick={() => go(1)} className="rounded-full">
                  Atrás
                </Button>
                <Button
                  onClick={() => go(3)}
                  className="rounded-full bg-primary px-6 font-bold text-primary-foreground hover:bg-[#ffd76a]"
                >
                  Publicar tienda
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-rise space-y-5">
              <h1 className="font-heading text-3xl font-bold tracking-tight">
                {name} ya está en el aire
              </h1>
              <p className="text-muted-foreground">
                Mock listo. En producción acá arrancaría inventario, carga de productos y el primer pedido de prueba.
              </p>
              <div className="rounded-2xl border border-primary/40 bg-gold-soft p-5">
                <p className="text-sm font-semibold text-primary">Tu tienda</p>
                <p className="mt-1 font-mono text-2xl font-bold">{domain}</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  SEO: {domain}/p/… · Pagos: Wompi plataforma · Envíos: Boxful
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={() => {
                    setConnected({ wompi: false, boxful: false, bank: false });
                    go(0);
                  }}
                  variant="secondary"
                  className="rounded-full"
                >
                  Reiniciar demo
                </Button>
                <Link
                  href="/"
                  className="inline-flex h-8 items-center rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground transition hover:bg-[#ffd76a]"
                >
                  Volver al landing
                </Link>
              </div>
            </div>
          )}
        </section>

        <aside className="rounded-[1.5rem] border border-white/10 bg-black/25 p-5 md:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Vista previa
          </p>
          <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#07101d]">
            <div className="border-b border-white/10 px-4 py-3 font-mono text-xs text-muted-foreground">
              https://{domain}
            </div>
            <div className="space-y-4 p-4">
              <div className="flex items-center justify-between">
                <p className="font-heading text-xl font-bold">{name || "Tu tienda"}</p>
                <span className="text-xs text-primary">
                  {step === 3 ? "Live" : "Borrador"}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {["Producto A", "Producto B"].map((p) => (
                  <div key={p} className="rounded-xl bg-white/[0.04] p-3">
                    <div className="mb-2 aspect-square rounded-lg bg-gradient-to-br from-[#243b5c] to-[#0b1524]" />
                    <p className="text-xs font-semibold">{p}</p>
                    <p className="font-mono text-[10px] text-muted-foreground">
                      /p/{slugify(p) || "item"}--id
                    </p>
                  </div>
                ))}
              </div>
              <div className="space-y-2 text-xs text-muted-foreground">
                <p>Wompi: {connected.wompi ? "conectado" : "pendiente"}</p>
                <p>Boxful: {connected.boxful ? "conectado" : "pendiente"}</p>
                <p>Banco merchant: {connected.bank ? "listo para liquidar" : "pendiente"}</p>
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Esto es solo UI de concepto para aterrizar la idea. Ningún dominio se compra ni se cobra de verdad.
          </p>
        </aside>
      </div>
    </main>
  );
}
