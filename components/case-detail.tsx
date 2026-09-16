"use client";
/* eslint-disable @next/next/no-html-link-for-pages */

import Image from "next/image";
import { ChevronLeft, CircleAlert, Copy, Flag, MapPin, Share2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AidCase, currency } from "@/lib/cases";

export function CaseDetail({ item }: { item: AidCase }) {
  async function copyAlias() {
    await navigator.clipboard.writeText(item.alias);
    toast.success("Alias copiado", { description: "Abrí tu app bancaria y verificá el titular antes de transferir." });
  }
  async function share() {
    const data = { title: item.title, text: item.summary, url: window.location.href };
    if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(window.location.href); toast.success("Enlace copiado"); }
  }
  return <AppShell hideMobileNav><main className="mx-auto max-w-6xl px-4 pb-24 pt-5 sm:px-6 sm:pt-8">
    <div className="mb-5 flex items-center justify-between"><Button asChild variant="ghost" className="-ml-3 rounded-full"><a href="/"><ChevronLeft />Volver a casos</a></Button><Button variant="outline" size="icon" className="rounded-full" onClick={share} aria-label="Compartir caso"><Share2 /></Button></div>
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.18fr)_minmax(340px,.82fr)] lg:items-start">
      <div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-muted"><Image src={item.image} alt={`${item.animal} descansando a salvo`} fill priority sizes="(max-width: 1024px) 100vw, 62vw" className="object-cover" /></div>
        <section className="py-7 sm:py-9">
          <div className="mb-4 flex flex-wrap items-center gap-2"><Badge className="bg-urgent text-white">{item.urgency}</Badge><Badge variant="secondary">{item.category}</Badge><span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin className="size-4" />{item.location}</span></div>
          <h1 className="font-display text-4xl font-black leading-[.98] tracking-[-.05em] sm:text-5xl">{item.title}</h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">{item.story}</p>
        </section>
        <section className="border-t py-7"><h2 className="font-display text-2xl font-black tracking-tight">Qué cubre el objetivo</h2><div className="mt-5 grid gap-3 sm:grid-cols-3">{[["Cirugía", "$290.000"], ["Estudios", "$55.000"], ["Controles", "$35.000"]].map(([label, value]) => <div key={label} className="rounded-2xl border bg-card p-4"><p className="text-sm text-muted-foreground">{label}</p><p className="mt-1 font-bold">{value}</p></div>)}</div></section>
        <section className="border-t py-7"><h2 className="font-display text-2xl font-black tracking-tight">Actualizaciones</h2><div className="mt-5 border-l-2 border-primary/20 pl-5"><p className="text-sm font-bold text-primary">Hoy</p><p className="mt-2 leading-relaxed">Lola ya tiene turno para los estudios prequirúrgicos. Gracias por compartir su caso.</p></div></section>
      </div>
      <aside className="sticky top-24 rounded-[1.75rem] border bg-card p-5 shadow-xl shadow-slate-900/5 sm:p-6">
        <p className="text-sm font-semibold text-muted-foreground">Objetivo de ayuda</p><p className="font-display mt-1 text-4xl font-black tracking-[-.04em]">{currency.format(item.goal)}</p><div className="my-5 h-px bg-border" />
        <div className="flex items-start gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary font-bold text-primary">{item.publisher.charAt(0)}</span><div><p className="font-bold">{item.publisher}</p><p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground"><ShieldCheck className="size-4 text-primary" />Contacto confirmado</p></div></div>
        <div className="mt-6 rounded-2xl bg-secondary/75 p-4"><p className="text-xs font-bold text-primary">Alias para transferir</p><p className="mt-2 break-all text-xl font-black tracking-wide">{item.alias}</p><p className="mt-1 text-sm text-muted-foreground">Titular: {item.accountHolder}</p><Button className="mt-4 h-12 w-full rounded-xl text-base" onClick={copyAlias}><Copy />Copiar alias</Button></div>
        <div className="mt-4 flex gap-2 rounded-xl bg-amber-50 p-3 text-sm leading-relaxed text-amber-950"><CircleAlert className="mt-0.5 size-4 shrink-0" /><p>La transferencia ocurre fuera de Huella. Verificá siempre el titular antes de confirmar.</p></div>
        <Button variant="outline" className="mt-4 h-11 w-full rounded-xl" onClick={share}><Share2 />Compartir este caso</Button>
        <Dialog><DialogTrigger asChild><Button variant="ghost" className="mt-2 w-full text-muted-foreground"><Flag />Reportar publicación</Button></DialogTrigger><DialogContent><DialogHeader><DialogTitle>Reportar esta publicación</DialogTitle><DialogDescription>Revisaremos el caso y podremos pausarlo si encontramos un riesgo.</DialogDescription></DialogHeader><div className="grid gap-2">{["Información falsa", "Alias sospechoso", "Contenido inapropiado", "El caso ya terminó"].map((reason) => <button key={reason} className="rounded-xl border p-3 text-left text-sm font-medium hover:bg-muted" onClick={() => toast.success("Reporte enviado")}>{reason}</button>)}</div><DialogFooter showCloseButton /></DialogContent></Dialog>
      </aside>
    </div>
    <div className="fixed inset-x-0 bottom-0 z-30 border-t bg-background/95 p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden"><div className="mx-auto flex max-w-md gap-2"><Button className="h-12 flex-1 rounded-xl" onClick={copyAlias}><Copy />Copiar alias</Button><Button variant="outline" size="icon-lg" className="h-12 w-12 rounded-xl" onClick={share} aria-label="Compartir"><Share2 /></Button></div></div>
  </main></AppShell>;
}
