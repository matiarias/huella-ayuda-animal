"use client";

import { useEffect, useState } from "react";
import { readPrototypeSession, type PrototypeSession } from "@/lib/prototype-session";

export function usePrototypeSession() {
  const [session, setSession] = useState<PrototypeSession | null | undefined>(undefined);

  useEffect(() => {
    const timer = window.setTimeout(() => setSession(readPrototypeSession()), 0);
    return () => window.clearTimeout(timer);
  }, []);

  return session;
}
