import Link from "next/link";

export function SiteNav() {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 md:px-8">
      <Link href="/" className="font-heading text-2xl font-extrabold tracking-tight text-foreground">
        Puesto
      </Link>
      <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
        <a href="#como" className="hover:text-foreground transition-colors">
          Cómo funciona
        </a>
        <a href="#dominio" className="hover:text-foreground transition-colors">
          Dominio limpio
        </a>
        <a href="#seo" className="hover:text-foreground transition-colors">
          Google
        </a>
      </nav>
      <div className="flex items-center gap-2">
        <Link
          href="/entrar"
          className="hidden rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground/90 transition hover:bg-white/5 sm:inline-flex"
        >
          Entrar
        </Link>
        <Link
          href="/entrar"
          className="inline-flex h-9 items-center rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground transition hover:bg-[#ffd76a]"
        >
          Empezar
        </Link>
      </div>
    </header>
  );
}
