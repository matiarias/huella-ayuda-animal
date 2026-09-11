"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeartHandshake, Home, Plus, ShieldCheck, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Ayudar", icon: Home },
  { href: "/publicar", label: "Publicar", icon: Plus },
  { href: "/mis-casos", label: "Mis casos", icon: UserRound },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return <div className="min-h-screen bg-background text-foreground">
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/92 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm"><HeartHandshake className="size-5" /></span>
          <span className="font-display text-lg font-extrabold tracking-[-0.025em]">Huella</span>
          <span className="hidden rounded-full bg-secondary px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-secondary-foreground sm:inline">Prototipo</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
          {nav.map((item) => { const active = pathname === item.href; return <Button key={item.href} asChild variant={active ? "secondary" : "ghost"} className="rounded-full"><Link href={item.href}><item.icon />{item.label}</Link></Button>; })}
          <Button asChild variant="ghost" size="icon" className="ml-1 rounded-full"><Link href="/moderacion" aria-label="Moderación"><ShieldCheck /></Link></Button>
        </nav>
        <Button asChild className="hidden rounded-full sm:inline-flex"><Link href="/publicar"><Plus />Publicar un caso</Link></Button>
        <Button asChild variant="ghost" size="icon" className="rounded-full md:hidden"><Link href="/registro" aria-label="Crear cuenta"><UserRound /></Link></Button>
      </div>
    </header>
    {children}
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/96 px-2 pb-[max(.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl md:hidden" aria-label="Navegación principal móvil">
      <div className="mx-auto grid max-w-md grid-cols-3">{nav.map((item) => { const active = pathname === item.href; return <Link key={item.href} href={item.href} className={cn("flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-xs font-semibold", active ? "text-primary" : "text-muted-foreground")}><item.icon className="size-5" />{item.label}</Link>; })}</div>
    </nav>
  </div>;
}
