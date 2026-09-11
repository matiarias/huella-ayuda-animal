import type { MetadataRoute } from "next";
import { aidCases } from "@/lib/cases";

const baseUrl = "https://huella-ayuda-animal-sj.matt-arias182.chatgpt.site";
export default function sitemap(): MetadataRoute.Sitemap { return [{ url: baseUrl, changeFrequency: "daily", priority: 1 }, ...aidCases.filter((item) => item.status === "publicado").map((item) => ({ url: `${baseUrl}/casos/${item.slug}`, changeFrequency: "daily" as const, priority: 0.8 }))]; }
