import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6"><Skeleton className="h-5 w-48" /><Skeleton className="mt-5 h-14 max-w-2xl" /><Skeleton className="mt-4 h-6 max-w-xl" /><div className="mt-8 flex flex-wrap gap-2">{[1,2,3,4].map((n) => <Skeleton key={n} className="h-10 w-28 rounded-full" />)}</div><div className="mt-7 grid overflow-hidden rounded-[2rem] border md:grid-cols-2"><Skeleton className="min-h-80" /><div className="space-y-4 p-8"><Skeleton className="h-4 w-32" /><Skeleton className="h-12 w-full" /><Skeleton className="h-20 w-full" /><Skeleton className="h-16 w-40" /></div></div></main>;
}
