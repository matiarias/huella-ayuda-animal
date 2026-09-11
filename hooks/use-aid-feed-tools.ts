"use client";

import { useEffect } from "react";

type ToolDefinition = {
  name: string; title: string; description: string; inputSchema: Record<string, unknown>;
  annotations: { readOnlyHint: boolean; untrustedContentHint: boolean };
  execute: (input: unknown) => unknown;
};
type ModelContext = { registerTool: (tool: ToolDefinition, options?: { signal?: AbortSignal }) => void | Promise<void> };
const allowed = ["Todos", "Urgentes", "Veterinaria", "Medicamentos", "Alimento", "Perros", "Gatos"];

export function useAidFeedTools(setFilter: (filter: string) => void) {
  useEffect(() => {
    const context = (document as Document & { modelContext?: ModelContext }).modelContext;
    if (!context?.registerTool) return;
    const lifecycle = new AbortController();
    const tool: ToolDefinition = {
      name: "filter_aid_cases",
      title: "Filtrar casos de ayuda",
      description: "Cambia el filtro visible del feed de casos de ayuda animal en San Juan.",
      inputSchema: { type: "object", properties: { filter: { type: "string", enum: allowed } }, required: ["filter"], additionalProperties: false },
      annotations: { readOnlyHint: true, untrustedContentHint: false },
      execute(input) {
        const filter = typeof input === "object" && input !== null && "filter" in input ? String((input as { filter: unknown }).filter) : "";
        if (!allowed.includes(filter)) throw new Error("Filtro no válido");
        setFilter(filter);
        return { filter, status: "applied" };
      },
    };
    void Promise.resolve(context.registerTool(tool, { signal: lifecycle.signal })).catch(() => undefined);
    return () => lifecycle.abort();
  }, [setFilter]);
}
