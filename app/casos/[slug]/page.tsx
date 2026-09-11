import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseDetail } from "@/components/case-detail";
import { aidCases, findCase } from "@/lib/cases";

export function generateStaticParams() { return aidCases.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const item = findCase(slug); if (!item) return {};
  return { title: item.title, description: item.summary, openGraph: { title: item.title, description: item.summary, images: [item.image] } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const item = findCase(slug); if (!item) notFound(); return <CaseDetail item={item} />; }
