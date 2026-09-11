import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", allow: "/", disallow: ["/mis-casos", "/moderacion", "/publicar"] }, sitemap: "https://huella-ayuda-animal-sj.matt-arias182.chatgpt.site/sitemap.xml" }; }
