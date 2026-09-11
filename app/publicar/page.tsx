import type { Metadata } from "next";
import { PublishWizard } from "@/components/publish-wizard";
export const metadata: Metadata = { title: "Publicar un caso" };
export default function Page() { return <PublishWizard />; }
