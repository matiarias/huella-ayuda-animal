export type PrototypeSession = {
  name: string;
  email: string;
};

export type PrototypeCase = {
  title: string;
  submittedAt: string;
};

const SESSION_KEY = "huella-prototype-session:v1";
const CASE_KEY = "huella-prototype-case:v1";

function readRecord(key: string): Record<string, unknown> | null {
  if (typeof window === "undefined") return null;

  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? "null");
    return value && typeof value === "object" && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

export function readPrototypeSession(): PrototypeSession | null {
  const value = readRecord(SESSION_KEY);
  if (!value || typeof value.name !== "string" || typeof value.email !== "string") {
    return null;
  }

  return { name: value.name, email: value.email };
}

export function savePrototypeSession(session: PrototypeSession) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function readPrototypeCase(): PrototypeCase | null {
  const value = readRecord(CASE_KEY);
  if (!value || typeof value.title !== "string" || typeof value.submittedAt !== "string") {
    return null;
  }

  return { title: value.title, submittedAt: value.submittedAt };
}

export function savePrototypeCase(title: string) {
  localStorage.setItem(CASE_KEY, JSON.stringify({ title, submittedAt: new Date().toISOString() }));
}
