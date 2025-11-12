"use client";

import { createContext, useContext, ReactNode } from "react";
import { Session } from "next-auth";

interface SessionContextValue {
  session: Session | null;
}

const SessionContext = createContext<SessionContextValue | undefined>(
  undefined
);

interface ClientSessionProviderProps {
  session: Session | null;
  children: ReactNode;
}

export default function ClientSessionProvider({
  session,
  children,
}: ClientSessionProviderProps) {
  return (
    <SessionContext.Provider value={{ session }}>
      {children}
    </SessionContext.Provider>
  );
}

// Hook to access session in client components
export function useSessionContext() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error(
      "useSessionContext must be used inside ClientSessionProvider"
    );
  }
  return context.session;
}
