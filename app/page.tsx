"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { SlidersHorizontal, Sparkles } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { CaseCard } from "@/components/case-card";
import { Button } from "@/components/ui/button";
import { aidCases } from "@/lib/cases";
import { useAidFeedTools } from "@/hooks/use-aid-feed-tools";

const filters = ["Todos", "Urgentes", "Veterinaria", "Medicamentos", "Alimento", "Perros", "Gatos"];

export default function Home() {
  const [filter, setFilter] = useState("Todos");
  const applyFilter = useCallback((value: string) => setFilter(value), []);
  useAidFeedTools(applyFilter);
  const filtered = useMemo(() => aidCases.filter((item) => filter === "Todos" || (filter === "Urgentes" && item.urgency === "Urgente") || item.category === filter || `${item.species}s` === filter), [filter]);
  const [featured, ...rest] = filter === "Todos" ? filtered : [];
  return <AppShell><main className="mx-auto max-w-6xl px-4 pb-28 pt-8 sm:px-6 sm:pt-12">
    <section className="mb-8 grid items-end gap-6 md:grid-cols-[1fr_auto]"><div><div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/8 px-3 py-1.5 text-sm font-bold text-primary"><Sparkles className="size-4" />Casos activos en San Juan</div><h1 className="font-display max-w-3xl text-4xl font-black leading-[.96] tracking-[-.055em] sm:text-5xl lg:text-6xl">Una ayuda concreta puede cambiar su historia.</h1><p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">Conocé casos reales, entendé qué necesitan y ayudá directamente a quien está a cargo.</p></div><Button asChild variant="outline" className="hidden rounded-full md:inline-flex"><a href="#casos"><SlidersHorizontal />Explorar casos</a></Button></section>
    <div className="scrollbar-none -mx-4 mb-7 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0" aria-label="Filtrar casos">{filters.map((item) => <Button key={item} variant={filter === item ? "default" : "outline"} className="h-10 rounded-full px-4" onClick={() => applyFilter(item)} aria-pressed={filter === item}>{item}</Button>)}</div>
    <section id="casos" aria-live="polite">{filter === "Todos" && featured ? <CaseCard item={featured} featured /> : null}<div className={filter === "Todos" ? "mt-6 grid gap-5 md:grid-cols-2" : "grid gap-5 md:grid-cols-2 lg:grid-cols-3"}>{(filter === "Todos" ? rest : filtered).map((item) => <CaseCard key={item.slug} item={item} />)}</div>{filtered.length === 0 ? <div className="rounded-[1.5rem] border border-dashed p-10 text-center"><h2 className="font-display text-xl font-extrabold">No encontramos casos con esos filtros</h2><p className="mt-2 text-muted-foreground">Probá con otra categoría.</p><Button className="mt-5 rounded-full" onClick={() => applyFilter("Todos")}>Ver todos</Button></div> : null}</section>
    <aside className="mt-10 rounded-[1.75rem] bg-ink px-6 py-7 text-white sm:flex sm:items-center sm:justify-between sm:px-8"><div><p className="text-sm font-bold text-white/65">Hay un animal que necesita ayuda</p><h2 className="font-display mt-1 text-2xl font-black tracking-tight">Publicá su caso en pocos minutos.</h2></div><Button asChild className="mt-5 rounded-full bg-white text-ink hover:bg-white/90 sm:mt-0"><Link href="/publicar">Comenzar publicación</Link></Button></aside>
  </main></AppShell>;
}
