"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Eye, EyeOff, HeartHandshake, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function RegisterPage() {
  const router = useRouter(); const [show, setShow] = useState(false);
  function submit(event: FormEvent) { event.preventDefault(); router.push("/publicar"); }
  return <main className="grid min-h-screen lg:grid-cols-2">
    <section className="flex items-center justify-center px-5 py-10"><div className="w-full max-w-md"><Link href="/" className="mb-10 inline-flex items-center gap-2.5"><span className="grid size-10 place-items-center rounded-xl bg-primary text-white"><HeartHandshake /></span><span className="font-display text-xl font-black">Huella</span></Link><p className="text-sm font-bold text-primary">Crear una cuenta</p><h1 className="font-display mt-2 text-4xl font-black tracking-[-.045em]">Publicá sin complicaciones.</h1><p className="mt-3 leading-relaxed text-muted-foreground">Explorar siempre es libre. Sólo necesitás una cuenta cuando quieras publicar.</p><Button variant="outline" className="mt-8 h-12 w-full rounded-xl"><span className="grid size-5 place-items-center rounded-full bg-white text-xs font-black text-blue-600">G</span>Continuar con Google</Button><div className="my-6 flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />o usá tu email<span className="h-px flex-1 bg-border" /></div><form onSubmit={submit} className="space-y-4"><div className="space-y-2"><Label htmlFor="name">Nombre para mostrar</Label><Input id="name" required placeholder="Tu nombre" /></div><div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" required type="email" placeholder="vos@ejemplo.com" /></div><div className="space-y-2"><Label htmlFor="password">Contraseña</Label><div className="relative"><Input id="password" required type={show ? "text" : "password"} minLength={8} className="pr-11" placeholder="Mínimo 8 caracteres" /><button type="button" className="absolute right-0 top-0 grid size-10 place-items-center text-muted-foreground" onClick={() => setShow(!show)} aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"}>{show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button></div></div><Button className="h-12 w-full rounded-xl"><Mail />Crear cuenta</Button></form><p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">Al continuar aceptás los Términos y la Política de privacidad.</p></div></section>
    <aside className="relative hidden overflow-hidden bg-ink p-12 text-white lg:flex lg:flex-col lg:justify-between"><div className="absolute -right-20 -top-20 size-72 rounded-full bg-primary/70 blur-2xl" /><p className="relative max-w-md text-lg leading-relaxed text-white/70">“Queremos que cada caso tenga un lugar claro donde ser entendido, ayudado y actualizado.”</p><div className="relative"><p className="font-display text-5xl font-black leading-[.98] tracking-[-.055em]">Menos pasos.<br />Más ayuda.</p><p className="mt-4 text-sm text-white/60">Proyecto piloto · San Juan, Argentina</p></div></aside>
  </main>;
}
