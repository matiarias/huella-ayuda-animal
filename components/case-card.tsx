import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AidCase, currency } from "@/lib/cases";

export function CaseCard({ item, featured = false }: { item: AidCase; featured?: boolean }) {
  return <article className={featured ? "group grid overflow-hidden rounded-[2rem] border bg-card shadow-sm md:grid-cols-[1.08fr_.92fr]" : "group overflow-hidden rounded-[1.5rem] border bg-card shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"}>
    <Link href={`/casos/${item.slug}`} className={featured ? "relative min-h-72 overflow-hidden md:min-h-[30rem]" : "relative block aspect-[4/3] overflow-hidden"}>
      <Image src={item.image} alt={`${item.animal}, protagonista del caso`} fill priority={featured} sizes={featured ? "(max-width: 768px) 100vw, 54vw" : "(max-width: 768px) 100vw, 33vw"} className="object-cover transition duration-500 group-hover:scale-[1.025]" style={{ objectPosition: item.imagePosition }} />
      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4"><Badge className={item.urgency === "Urgente" ? "bg-urgent text-white" : "bg-white/92 text-foreground shadow-sm"}>{item.urgency}</Badge><span className="grid size-10 place-items-center rounded-full bg-white/92 text-foreground shadow-sm"><ArrowUpRight className="size-4" /></span></div>
    </Link>
    <div className={featured ? "flex flex-col justify-center p-6 sm:p-8 lg:p-10" : "p-5"}>
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[.08em] text-primary"><span>{item.category}</span><span className="text-border">/</span><span className="inline-flex items-center gap-1 normal-case tracking-normal text-muted-foreground"><MapPin className="size-3.5" />{item.location}</span></div>
      <h2 className={featured ? "font-display text-3xl font-black leading-[1.02] tracking-[-.045em] sm:text-4xl" : "font-display text-xl font-extrabold leading-tight tracking-[-.025em]"}><Link href={`/casos/${item.slug}`}>{item.title}</Link></h2>
      <p className="mt-3 leading-relaxed text-muted-foreground">{item.summary}</p>
      <div className="mt-5 border-t pt-5"><p className="text-xs font-semibold uppercase tracking-[.08em] text-muted-foreground">Objetivo</p><p className="font-display mt-1 text-2xl font-black tracking-tight">{currency.format(item.goal)}</p><p className="mt-1 text-sm text-muted-foreground">Publicado por {item.publisher} · {item.joined.toLowerCase()}</p></div>
    </div>
  </article>;
}
