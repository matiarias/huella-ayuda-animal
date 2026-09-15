"use client";

import Link from "next/link";
import { CheckCircle2, Clock3, PenLine, Plus, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { usePrototypeSession } from "@/hooks/use-prototype-session";
import { readPrototypeCase, type PrototypeCase } from "@/lib/prototype-session";
import { useEffect, useState } from "react";

const items = [
  { title: "Lola necesita una cirugía urgente", status: "Publicado", date: "Actualizado hoy", tone: "bg-emerald-50 text-emerald-800", icon: CheckCircle2 },
  { title: "Medicación para Felipe", status: "En revisión", date: "Enviado hace 2 horas", tone: "bg-amber-50 text-amber-800", icon: Clock3 },
  { title: "Ayuda para dos cachorros", status: "Necesita cambios", date: "Observación del equipo", tone: "bg-red-50 text-red-800", icon: ShieldAlert },
];

export default function MyCases() {
  const session = usePrototypeSession(); const [prototypeCase, setPrototypeCase] = useState<PrototypeCase | null>(null);
  useEffect(() => { const timer = window.setTimeout(() => setPrototypeCase(readPrototypeCase()), 0); return () => window.clearTimeout(timer); }, []);
  if (session === undefined) return <AppShell><main className="mx-auto grid min-h-[75vh] place-items-center px-4 pb-28"><p className="text-muted-foreground">Cargando tus casos…</p></main></AppShell>;
  if (!session) return <AppShell><main className="mx-auto grid min-h-[75vh] place-items-center px-4 pb-28"><div className="rounded-[1.75rem] border bg-card p-7 text-center shadow-sm"><p className="text-sm font-bold text-primary">Tu espacio personal</p><h1 className="font-display mt-2 text-3xl font-black">Ingresá para ver tus casos.</h1><Button asChild className="mt-6 rounded-full"><Link href="/registro?continuar=/mis-casos">Ingresar o crear cuenta</Link></Button></div></main></AppShell>;
  const visibleItems = prototypeCase ? [{ title: prototypeCase.title, status: "En revisión", date: "Enviado hace instantes", tone: "bg-amber-50 text-amber-800", icon: Clock3 }, ...items] : items;
  return <AppShell><main className="mx-auto max-w-5xl px-4 pb-28 pt-8 sm:px-6 sm:pt-12"><div className="flex items-end justify-between"><div><p className="text-sm font-bold text-primary">Tu espacio</p><h1 className="font-display mt-1 text-4xl font-black tracking-[-.045em]">Mis casos</h1><p className="mt-2 text-muted-foreground">Mantené cada historia actualizada.</p></div><Button asChild className="rounded-full"><Link href="/publicar"><Plus />Nuevo caso</Link></Button></div><div className="mt-8 grid gap-4">{visibleItems.map((item) => <article key={`${item.title}-${item.status}`} className="rounded-[1.4rem] border bg-card p-5 shadow-sm sm:flex sm:items-center sm:justify-between"><div className="flex items-start gap-4"><span className={`grid size-11 shrink-0 place-items-center rounded-xl ${item.tone}`}><item.icon className="size-5" /></span><div><Badge variant="outline" className={item.tone}>{item.status}</Badge><h2 className="font-display mt-2 text-xl font-black tracking-tight">{item.title}</h2><p className="mt-1 text-sm text-muted-foreground">{item.date}</p></div></div><div className="mt-5 flex gap-2 sm:mt-0"><Dialog><DialogTrigger asChild><Button variant="outline" className="rounded-full" disabled={item.status !== "Publicado"}><PenLine />Actualizar</Button></DialogTrigger><DialogContent><DialogHeader><DialogTitle>Publicar una actualización</DialogTitle><DialogDescription>Contá qué cambió para quienes siguen el caso.</DialogDescription></DialogHeader><Textarea rows={5} placeholder="Ej. Ya tenemos turno para los estudios..." /><DialogFooter><Button onClick={() => toast.success("Actualización publicada")}>Publicar actualización</Button></DialogFooter></DialogContent></Dialog></div></article>)}</div><section className="mt-10 rounded-[1.5rem] border border-dashed p-6"><h2 className="font-display text-xl font-black">Cuando el caso termine</h2><p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">Cerralo con una actualización final. Así la comunidad sabe qué ocurrió y el caso deja de aparecer como activo.</p><Button variant="outline" className="mt-4 rounded-full" onClick={() => toast.info("Elegí un caso publicado para cerrarlo")}>Conocer el flujo de cierre</Button></section></main></AppShell>;
}
