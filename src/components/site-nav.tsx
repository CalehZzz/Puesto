import Link from "next/link";
import { Button } from "@/components/ui/button";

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
      <Button
        render={<Link href="/demo" />}
        className="rounded-full bg-primary px-5 font-bold text-primary-foreground hover:bg-[#ffd76a]"
      >
        Probar el flujo
      </Button>
    </header>
  );
}
