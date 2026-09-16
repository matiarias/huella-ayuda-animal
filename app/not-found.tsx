/* eslint-disable @next/next/no-html-link-for-pages */
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() { return <main className="grid min-h-screen place-items-center px-5"><div className="max-w-md text-center"><span className="mx-auto grid size-16 place-items-center rounded-full bg-secondary text-primary"><SearchX className="size-8" /></span><h1 className="font-display mt-5 text-3xl font-black">Este caso no está disponible</h1><p className="mt-3 leading-relaxed text-muted-foreground">Puede haber sido cerrado, suspendido o el enlace no es correcto.</p><Button asChild className="mt-6 rounded-full"><a href="/">Ver casos activos</a></Button></div></main>; }
