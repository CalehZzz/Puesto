"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  BANKS,
  STORE_SUGGESTIONS,
  TLDS,
  checkDomainsLocal,
  clearMerchant,
  loadMerchant,
  saveMerchant,
  slugify,
  type DomainHit,
  type MerchantProfile,
} from "@/lib/merchant";

export default function PanelPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<MerchantProfile | null>(null);
  const [pending, startTransition] = useTransition();
  const [checking, setChecking] = useState(false);
  const [hits, setHits] = useState<DomainHit[]>([]);
  const [account, setAccount] = useState("");

  useEffect(() => {
    const m = loadMerchant();
    if (!m) {
      router.replace("/entrar");
      return;
    }
    setProfile(m);
    setAccount(m.accountLast4 ? `••••${m.accountLast4}` : "");
  }, [router]);

  const slug = useMemo(
    () => slugify(profile?.storeName || "") || "tienda",
    [profile?.storeName],
  );

  function patch(partial: Partial<MerchantProfile>) {
    setProfile((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...partial };
      saveMerchant(next);
      return next;
    });
  }

  async function checkDomains(tld: MerchantProfile["tld"]) {
    if (!profile) return;
    setChecking(true);
    setHits([]);
    patch({ tld });
    let usedApi = false;
    try {
      const res = await fetch("/api/domains/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          tlds: [tld.replace(".", "")],
        }),
      });
      const contentType = res.headers.get("content-type") || "";
      if (res.ok && contentType.includes("application/json")) {
        const data = (await res.json()) as { results?: DomainHit[] };
        if (data.results?.length) {
          setHits(data.results);
          usedApi = true;
        }
      }
    } catch {
      // GitHub Pages / static host — no API
    } finally {
      setChecking(false);
    }
    if (!usedApi) setHits(checkDomainsLocal(slug, tld));
  }

  function logout() {
    clearMerchant();
    router.push("/entrar");
  }

  if (!profile) {
    return (
      <main className="flex flex-1 items-center justify-center text-muted-foreground">
        Cargando…
      </main>
    );
  }

  const step = profile.step;

  return (
    <main className="mx-auto flex min-h-full w-full max-w-lg flex-1 flex-col px-5 py-8">
      <div className="mb-8 flex items-center justify-between gap-3">
        <Link href="/" className="font-heading text-xl font-extrabold tracking-tight">
          Puesto
        </Link>
        <button
          type="button"
          onClick={logout}
          className="text-sm font-semibold text-muted-foreground hover:text-foreground"
        >
          Salir
        </button>
      </div>

      <div className="mb-6 flex gap-2">
        {["Nombre", "Dominio", "Banco", "Listo"].map((label, i) => (
          <div
            key={label}
            className={`h-1.5 flex-1 rounded-full ${
              step >= i ? "bg-primary" : "bg-white/10"
            }`}
          />
        ))}
      </div>

      {step === 0 && (
        <section className="animate-rise space-y-5">
          <Badge className="rounded-full border-0 bg-gold-soft text-primary">Paso 1</Badge>
          <h1 className="font-heading text-3xl font-bold tracking-tight">
            ¿Cómo se llama tu tienda?
          </h1>
          <p className="text-muted-foreground">Tocá una opción o escribí el nombre.</p>
          <div className="flex flex-wrap gap-2">
            {STORE_SUGGESTIONS.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => patch({ storeName: name })}
                className={`rounded-full px-4 py-2.5 text-sm font-bold transition ${
                  profile.storeName === name
                    ? "bg-primary text-primary-foreground"
                    : "border border-white/15 text-muted-foreground hover:bg-white/5"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
          <Input
            value={profile.storeName}
            onChange={(e) => patch({ storeName: e.target.value })}
            placeholder="Nombre de la tienda"
            className="h-12 rounded-xl border-white/15 bg-black/25 text-lg"
          />
          <Button
            disabled={!profile.storeName.trim()}
            onClick={() => patch({ step: 1 })}
            className="h-12 w-full rounded-full bg-primary text-base font-extrabold text-primary-foreground hover:bg-[#ffd76a]"
          >
            Seguir
          </Button>
        </section>
      )}

      {step === 1 && (
        <section className="animate-rise space-y-5">
          <Badge className="rounded-full border-0 bg-gold-soft text-primary">Paso 2</Badge>
          <h1 className="font-heading text-3xl font-bold tracking-tight">
            Elegí el dominio
          </h1>
          <p className="text-muted-foreground">
            Va incluido en tu plan. Solo ves si está disponible — sin precios.
          </p>
          <p className="font-mono text-lg font-bold">
            {slug}
            <span className="text-primary">{profile.tld}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {TLDS.map((tld) => (
              <button
                key={tld}
                type="button"
                disabled={checking}
                onClick={() => startTransition(() => void checkDomains(tld))}
                className={`rounded-full px-5 py-3 text-sm font-extrabold transition ${
                  profile.tld === tld && hits.length
                    ? "bg-primary text-primary-foreground"
                    : "border border-white/15 hover:bg-white/5"
                }`}
              >
                Buscar {tld}
              </button>
            ))}
          </div>
          {checking ? (
            <p className="text-sm text-muted-foreground">Revisando…</p>
          ) : (
            <ul className="space-y-2">
              {hits.map((hit) => (
                <li key={hit.domain}>
                  <button
                    type="button"
                    disabled={!hit.available}
                    onClick={() => {
                      if (!hit.available) return;
                      const tld = (`.${hit.domain.split(".").pop()}` || ".com") as MerchantProfile["tld"];
                      patch({
                        domain: hit.domain,
                        tld: TLDS.includes(tld) ? tld : ".com",
                        step: 2,
                      });
                    }}
                    className={`flex w-full items-center justify-between rounded-2xl border px-4 py-4 text-left transition ${
                      hit.available
                        ? "border-primary/40 bg-gold-soft hover:bg-primary/20"
                        : "border-white/10 bg-black/20 opacity-60"
                    }`}
                  >
                    <span className="font-mono font-bold">{hit.domain}</span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        hit.available
                          ? "bg-primary text-primary-foreground"
                          : "bg-white/10 text-muted-foreground"
                      }`}
                    >
                      {hit.available
                        ? hit.reason === "manual_sv"
                          ? "Lo gestionamos"
                          : "Tomar"
                        : "No disponible"}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <Button
            variant="secondary"
            onClick={() => patch({ step: 0 })}
            className="rounded-full"
          >
            Atrás
          </Button>
        </section>
      )}

      {step === 2 && (
        <section className="animate-rise space-y-5">
          <Badge className="rounded-full border-0 bg-gold-soft text-primary">Paso 3</Badge>
          <h1 className="font-heading text-3xl font-bold tracking-tight">
            ¿A qué banco te liquidamos?
          </h1>
          <p className="text-muted-foreground">
            Tocá tu banco. Ahí llega lo de tus ventas (Wompi / contraentrega).
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {BANKS.map((bank) => (
              <button
                key={bank}
                type="button"
                onClick={() => patch({ bank })}
                className={`rounded-2xl border px-4 py-4 text-left text-sm font-bold transition ${
                  profile.bank === bank
                    ? "border-primary/50 bg-gold-soft"
                    : "border-white/10 bg-black/20 hover:bg-white/5"
                }`}
              >
                {bank}
              </button>
            ))}
          </div>
          <Input
            inputMode="numeric"
            placeholder="Número de cuenta"
            value={account}
            onChange={(e) => setAccount(e.target.value)}
            className="h-12 rounded-xl border-white/15 bg-black/25"
          />
          <Button
            disabled={!profile.bank || account.replace(/\D/g, "").length < 4}
            onClick={() => {
              const digits = account.replace(/\D/g, "");
              patch({
                accountLast4: digits.slice(-4),
                step: 3,
              });
            }}
            className="h-12 w-full rounded-full bg-primary text-base font-extrabold text-primary-foreground hover:bg-[#ffd76a]"
          >
            Confirmar
          </Button>
          <Button
            variant="secondary"
            onClick={() => patch({ step: 1 })}
            className="rounded-full"
          >
            Atrás
          </Button>
        </section>
      )}

      {step === 3 && (
        <section className="animate-rise space-y-5">
          <Badge className="rounded-full border-0 bg-gold-soft text-primary">Listo</Badge>
          <h1 className="font-heading text-3xl font-bold tracking-tight">
            {profile.storeName} ya está en marcha
          </h1>
          <p className="text-muted-foreground">
            Pagos (Wompi) y envíos (Boxful) van con Puesto. Dominio incluido en el plan.
          </p>
          <div className="space-y-3 rounded-[1.5rem] border border-primary/30 bg-gold-soft p-5">
            <Row label="Tienda" value={profile.storeName} />
            <Row label="Dominio" value={profile.domain || `${slug}${profile.tld}`} />
            <Row label="Banco" value={`${profile.bank} ·••${profile.accountLast4}`} />
            <Row label="Cuenta" value={profile.email} />
          </div>
          <div className="grid gap-2">
            <Button
              className="h-12 rounded-full bg-primary font-extrabold text-primary-foreground hover:bg-[#ffd76a]"
              onClick={() => {
                /* stay on done — future: open store admin */
              }}
            >
              Ir a mi tienda (próximamente)
            </Button>
            <Button
              variant="secondary"
              className="h-11 rounded-full"
              disabled={pending}
              onClick={() =>
                startTransition(() => {
                  patch({
                    storeName: "",
                    domain: "",
                    bank: "",
                    accountLast4: "",
                    step: 0,
                  });
                  setHits([]);
                  setAccount("");
                })
              }
            >
              Reiniciar configuración
            </Button>
          </div>
        </section>
      )}
    </main>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2 last:border-0 last:pb-0">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <span className="text-right text-sm font-bold">{value}</span>
    </div>
  );
}
