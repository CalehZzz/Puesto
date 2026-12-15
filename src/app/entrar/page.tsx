"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  emptyMerchant,
  loginLocalAccount,
  registerLocalAccount,
  saveMerchant,
} from "@/lib/merchant";

type Mode = "entrar" | "crear";

export default function EntrarPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("crear");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function finish(nextEmail: string) {
    saveMerchant(emptyMerchant(nextEmail));
    router.push("/panel");
  }

  function goDemo() {
    startTransition(() => {
      finish("demo@puesto.app");
    });
  }

  async function submit() {
    setError("");
    const normalized = email.trim().toLowerCase();

    // Prefer API when a real server is running; always fall back so Pages works.
    try {
      const path = mode === "crear" ? "/api/auth/register" : "/api/auth/login";
      const res = await fetch(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalized, password }),
      });
      const contentType = res.headers.get("content-type") || "";
      if (res.ok && contentType.includes("application/json")) {
        const data = (await res.json()) as {
          message?: string;
          email?: string;
          needsConfirm?: boolean;
        };
        if (data.needsConfirm) {
          setError("Revisá tu correo para confirmar, o usá Entrar en demo.");
          return;
        }
        finish(data.email || normalized);
        return;
      }
    } catch {
      // static host / offline → local
    }

    const local =
      mode === "crear"
        ? registerLocalAccount(normalized, password)
        : loginLocalAccount(normalized, password);
    if (!local.ok) {
      setError(local.message);
      return;
    }
    finish(normalized);
  }

  return (
    <main className="mx-auto flex min-h-full w-full max-w-md flex-1 flex-col px-5 py-10">
      <Link href="/" className="font-heading text-2xl font-extrabold tracking-tight">
        Puesto
      </Link>

      <div className="mt-10 animate-rise">
        <h1 className="font-heading text-3xl font-bold tracking-tight">
          {mode === "crear" ? "Creá tu cuenta" : "Entrá a tu panel"}
        </h1>
        <p className="mt-2 text-muted-foreground">
          Un solo paso. Después configurás la tienda tocando botones.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-2 rounded-full bg-white/5 p-1">
          <button
            type="button"
            onClick={() => setMode("crear")}
            className={`rounded-full py-2.5 text-sm font-bold transition ${
              mode === "crear"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Crear cuenta
          </button>
          <button
            type="button"
            onClick={() => setMode("entrar")}
            className={`rounded-full py-2.5 text-sm font-bold transition ${
              mode === "entrar"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Ya tengo cuenta
          </button>
        </div>

        <div className="mt-6 space-y-3">
          <Input
            type="email"
            autoComplete="email"
            placeholder="tu@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 rounded-xl border-white/15 bg-black/25"
          />
          <Input
            type="password"
            autoComplete={mode === "crear" ? "new-password" : "current-password"}
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-12 rounded-xl border-white/15 bg-black/25"
          />
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <Button
            disabled={pending || !email || !password}
            onClick={() => startTransition(() => void submit())}
            className="h-12 w-full rounded-full bg-primary text-base font-extrabold text-primary-foreground hover:bg-[#ffd76a]"
          >
            {pending ? "Un segundo…" : mode === "crear" ? "Crear y seguir" : "Entrar"}
          </Button>
        </div>

        <div className="relative my-8 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <span className="bg-background px-3 relative z-10">o</span>
          <span className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
        </div>

        <Button
          variant="secondary"
          disabled={pending}
          onClick={goDemo}
          className="h-12 w-full rounded-full border border-white/15 bg-white/5 text-base font-bold hover:bg-white/10"
        >
          Entrar en demo (1 toque)
        </Button>
      </div>
    </main>
  );
}
