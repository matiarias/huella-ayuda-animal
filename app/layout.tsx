import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: { default: "Huella · Ayuda animal en San Juan", template: "%s · Huella" },
  description: "Descubrí y compartí casos de animales que necesitan ayuda en San Juan.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR">
      <body className="antialiased">{children}<Toaster richColors position="top-center" /></body>
    </html>
  );
}
