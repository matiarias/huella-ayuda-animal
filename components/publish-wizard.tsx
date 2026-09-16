"use client";
/* eslint-disable @next/next/no-html-link-for-pages */

import { FormEvent, useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Cloud, ImagePlus, Save, ShieldCheck, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { currency } from "@/lib/cases";
import { savePrototypeCase } from "@/lib/prototype-session";
import { usePrototypeSession } from "@/hooks/use-prototype-session";

type Draft = { title: string; animal: string; species: string; category: string; urgency: string; location: string; story: string; goal: string; alias: string; holder: string; consent: boolean };
const initial: Draft = { title: "", animal: "", species: "Perro", category: "Veterinaria", urgency: "Alta", location: "Capital", story: "", goal: "", alias: "", holder: "", consent: false };
const DRAFT_STORAGE_KEY = "huella-draft:v1";
const LEGACY_DRAFT_STORAGE_KEY = "huella-draft";
const steps = ["El animal", "La ayuda", "Cómo ayudar", "Revisar"];

function draftString(value: unknown, fallback: string) { return typeof value === "string" ? value : fallback; }

function readSavedDraft(): Draft | null {
  try {
    const rawDraft = localStorage.getItem(DRAFT_STORAGE_KEY) ?? localStorage.getItem(LEGACY_DRAFT_STORAGE_KEY);
    if (!rawDraft) return null;
    const parsed: unknown = JSON.parse(rawDraft);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    const draft = parsed as Partial<Draft>;
    return {
      title: draftString(draft.title, initial.title), animal: draftString(draft.animal, initial.animal), species: draftString(draft.species, initial.species),
      category: draftString(draft.category, initial.category), urgency: draftString(draft.urgency, initial.urgency), location: draftString(draft.location, initial.location),
      story: draftString(draft.story, initial.story), goal: draftString(draft.goal, initial.goal), alias: draftString(draft.alias, initial.alias),
      holder: draftString(draft.holder, initial.holder), consent: typeof draft.consent === "boolean" ? draft.consent : initial.consent,
    };
  } catch { return null; }
}

function removeSavedDraft() {
  try { localStorage.removeItem(DRAFT_STORAGE_KEY); localStorage.removeItem(LEGACY_DRAFT_STORAGE_KEY); }
  catch { /* El envío no debe fallar si el almacenamiento no está disponible. */ }
}

export function PublishWizard() {
  const [step, setStep] = useState(0); const [draft, setDraft] = useState(initial); const [submitted, setSubmitted] = useState(false); const [verified, setVerified] = useState(false);
  const session = usePrototypeSession();
  useEffect(() => { const timer = window.setTimeout(() => { const savedDraft = readSavedDraft(); if (savedDraft) setDraft(savedDraft); }, 0); return () => window.clearTimeout(timer); }, []);
  function update<K extends keyof Draft>(key: K, value: Draft[K]) { setDraft((current) => ({ ...current, [key]: value })); }
  function save() { try { localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft)); toast.success("Borrador guardado"); } catch { toast.error("No pudimos guardar el borrador en este dispositivo"); } }
  function next(event?: FormEvent) { event?.preventDefault(); save(); setStep((value) => Math.min(3, value + 1)); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function submit() { if (!verified) { toast.info("Confirmá tu teléfono antes de enviar"); return; } savePrototypeCase(draft.title); setSubmitted(true); removeSavedDraft(); }

  if (session === undefined) return <AppShell><main className="mx-auto grid min-h-[75vh] max-w-xl place-items-center px-4 pb-28"><p className="text-muted-foreground">Preparando tu publicación…</p></main></AppShell>;
  if (!session) return <AppShell><main className="mx-auto grid min-h-[75vh] max-w-xl place-items-center px-4 pb-28"><div className="rounded-[1.75rem] border bg-card p-7 text-center shadow-sm"><p className="text-sm font-bold text-primary">Antes de publicar</p><h1 className="font-display mt-2 text-3xl font-black tracking-[-.04em]">Ingresá para guardar y seguir tu caso.</h1><p className="mt-3 leading-relaxed text-muted-foreground">En este prototipo, el acceso se guarda sólo en este dispositivo.</p><Button asChild className="mt-6 rounded-full"><a href="/registro?continuar=/publicar">Ingresar o crear cuenta</a></Button></div></main></AppShell>;

  if (submitted) return <AppShell><main className="mx-auto grid min-h-[75vh] max-w-xl place-items-center px-4 pb-28"><div className="text-center"><span className="mx-auto grid size-20 place-items-center rounded-full bg-secondary text-primary"><CheckCircle2 className="size-10" /></span><p className="mt-6 text-sm font-bold uppercase tracking-[.1em] text-primary">Publicación enviada</p><h1 className="font-display mt-2 text-4xl font-black tracking-[-.045em]">Ya está en revisión.</h1><p className="mx-auto mt-4 max-w-md leading-relaxed text-muted-foreground">Esta es tu primera publicación. Revisaremos que la información sea clara antes de hacerla visible.</p><div className="mt-7 flex justify-center gap-3"><Button asChild variant="outline" className="rounded-full"><a href="/mis-casos">Ver mis casos</a></Button><Button asChild className="rounded-full"><a href="/">Volver a Ayudar</a></Button></div></div></main></AppShell>;

  return <AppShell><main className="mx-auto max-w-3xl px-4 pb-28 pt-6 sm:px-6 sm:pt-10">
    <div className="mb-7 flex items-center justify-between"><div><p className="text-sm font-bold text-primary">Nueva publicación</p><h1 className="font-display text-3xl font-black tracking-[-.04em] sm:text-4xl">Contanos qué necesita.</h1></div><Button variant="ghost" className="rounded-full" onClick={save}><Save />Guardar</Button></div>
    <ol className="mb-8 grid grid-cols-4 gap-2" aria-label="Progreso">{steps.map((label, index) => <li key={label}><div className={`h-1.5 rounded-full ${index <= step ? "bg-primary" : "bg-muted"}`} /><p className={`mt-2 hidden text-xs font-semibold sm:block ${index === step ? "text-foreground" : "text-muted-foreground"}`}>{label}</p></li>)}</ol>
    <form onSubmit={next} className="rounded-[1.75rem] border bg-card p-5 shadow-sm sm:p-8">
      {step === 0 && <div className="space-y-6"><Heading eyebrow="Paso 1 de 4" title="Primero, el animal" text="Usá una foto clara y datos simples para que cualquiera entienda el caso." /><div className="relative grid aspect-[16/8] place-items-center overflow-hidden rounded-2xl border-2 border-dashed bg-muted/55"><Image src="/caso-lola.png" alt="Vista previa de la foto" fill className="object-cover opacity-35" /><Button type="button" variant="secondary" className="relative rounded-full"><ImagePlus />Elegir fotos</Button></div><Field label="Nombre del animal" hint="Opcional si no lo conocés"><Input value={draft.animal} onChange={(e) => update("animal", e.target.value)} placeholder="Ej. Lola" /></Field><Field label="Título del caso"><Input required value={draft.title} onChange={(e) => update("title", e.target.value)} placeholder="Ej. Lola necesita una cirugía" /></Field><div className="grid gap-4 sm:grid-cols-2"><SelectField label="Especie" value={draft.species} onChange={(value) => update("species", value)} options={["Perro", "Gato", "Otro"]} /><SelectField label="Zona aproximada" value={draft.location} onChange={(value) => update("location", value)} options={["Capital", "Rawson", "Rivadavia", "Santa Lucía", "Pocito", "Otra"]} /></div></div>}
      {step === 1 && <div className="space-y-6"><Heading eyebrow="Paso 2 de 4" title="La ayuda que necesita" text="Evitá tecnicismos. Contá qué pasó, qué se necesita y para qué se usará el dinero." /><div className="grid gap-4 sm:grid-cols-2"><SelectField label="Tipo de ayuda" value={draft.category} onChange={(value) => update("category", value)} options={["Veterinaria", "Medicamentos", "Alimento", "Tránsito"]} /><SelectField label="Urgencia" value={draft.urgency} onChange={(value) => update("urgency", value)} options={["Urgente", "Alta", "Normal"]} /></div><Field label="Historia del caso" hint={`${draft.story.length}/800`}><Textarea required maxLength={800} rows={7} value={draft.story} onChange={(e) => update("story", e.target.value)} placeholder="Contá qué pasó y cuál es la situación actual..." /></Field><Field label="Objetivo estimado"><div className="relative"><span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold">$</span><Input required inputMode="numeric" className="pl-8" value={draft.goal} onChange={(e) => update("goal", e.target.value.replace(/\D/g, ""))} placeholder="380000" /></div></Field></div>}
      {step === 2 && <div className="space-y-6"><Heading eyebrow="Paso 3 de 4" title="Datos para recibir ayuda" text="El alias y el titular se mostrarán públicamente. Huella no procesa ni confirma transferencias." />{!verified ? <div className="rounded-2xl border bg-secondary/55 p-5"><div className="flex gap-3"><Smartphone className="mt-1 size-5 text-primary" /><div><p className="font-bold">Confirmá tu teléfono</p><p className="mt-1 text-sm leading-relaxed text-muted-foreground">Lo pedimos una sola vez, antes de tu primera publicación. Tu número nunca será público.</p></div></div><Button type="button" variant="outline" className="mt-4 rounded-full bg-background" onClick={() => { setVerified(true); toast.success("Teléfono confirmado para el prototipo"); }}><ShieldCheck />Confirmar ahora</Button></div> : <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-4 font-semibold text-emerald-800"><Check className="size-5" />Teléfono confirmado</div>}<Field label="Alias"><Input required autoCapitalize="characters" value={draft.alias} onChange={(e) => update("alias", e.target.value.toUpperCase())} placeholder="AYUDA.LOLA.SJ" /></Field><Field label="Nombre del titular"><Input required value={draft.holder} onChange={(e) => update("holder", e.target.value)} placeholder="Como aparece en la cuenta" /></Field><label className="flex cursor-pointer items-start gap-3 rounded-xl border p-4"><Checkbox checked={draft.consent} onCheckedChange={(value) => update("consent", Boolean(value))} /><span className="text-sm leading-relaxed">Acepto que el alias y el nombre del titular se muestren públicamente en esta campaña.</span></label></div>}
      {step === 3 && <div className="space-y-6"><Heading eyebrow="Paso 4 de 4" title="Así se verá tu caso" text="Revisá la información antes de enviarla. Podrás corregirla si el equipo te deja una observación." /><div className="overflow-hidden rounded-2xl border"><div className="relative aspect-[16/8]"><Image src="/caso-lola.png" alt="Vista previa del caso" fill className="object-cover" /><Badge className="absolute left-4 top-4 bg-urgent text-white">{draft.urgency}</Badge></div><div className="p-5"><p className="text-xs font-bold uppercase tracking-wide text-primary">{draft.category} · {draft.location}, San Juan</p><h2 className="font-display mt-2 text-2xl font-black tracking-tight">{draft.title || "El título de tu caso"}</h2><p className="mt-3 line-clamp-3 text-muted-foreground">{draft.story || "Tu historia aparecerá acá."}</p><p className="mt-5 text-sm text-muted-foreground">Objetivo</p><p className="font-display text-2xl font-black">{currency.format(Number(draft.goal || 0))}</p></div></div><div className="rounded-2xl bg-secondary/60 p-4"><p className="text-sm font-bold text-primary">Alias público</p><p className="mt-1 font-black">{draft.alias || "Sin completar"}</p><p className="text-sm text-muted-foreground">Titular: {draft.holder || "Sin completar"}</p></div></div>}
      <div className="mt-8 flex items-center justify-between border-t pt-5">{step > 0 ? <Button type="button" variant="ghost" className="rounded-full" onClick={() => setStep(step - 1)}><ArrowLeft />Atrás</Button> : <span />}{step < 3 ? <Button type="submit" className="rounded-full">Continuar<ArrowRight /></Button> : <Button type="button" className="rounded-full" disabled={!draft.consent || !draft.alias || !draft.title} onClick={submit}><Cloud />Enviar a revisión</Button>}</div>
    </form>
  </main></AppShell>;
}

function Heading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) { return <div><p className="text-sm font-bold text-primary">{eyebrow}</p><h2 className="font-display mt-1 text-2xl font-black tracking-[-.03em]">{title}</h2><p className="mt-2 leading-relaxed text-muted-foreground">{text}</p></div>; }
function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) { return <div className="space-y-2"><div className="flex justify-between"><Label>{label}</Label>{hint && <span className="text-xs text-muted-foreground">{hint}</span>}</div>{children}</div>; }
function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) { return <Field label={label}><select className="h-10 w-full rounded-md border bg-background px-3 text-sm" value={value} onChange={(e) => onChange(e.target.value)}>{options.map((option) => <option key={option}>{option}</option>)}</select></Field>; }
