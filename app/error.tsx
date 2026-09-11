"use client";

import { useEffect } from "react";
import { CircleAlert, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <main className="grid min-h-screen place-items-center px-5"><div className="max-w-md text-center"><span className="mx-auto grid size-16 place-items-center rounded-full bg-red-50 text-destructive"><CircleAlert className="size-8" /></span><h1 className="font-display mt-5 text-3xl font-black">No pudimos cargar esta pantalla</h1><p className="mt-3 leading-relaxed text-muted-foreground">Tu información sigue guardada. Revisá tu conexión e intentá nuevamente.</p><Button className="mt-6 rounded-full" onClick={reset}><RotateCcw />Reintentar</Button></div></main>;
}
