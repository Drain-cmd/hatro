"use client";

import { useSession } from "next-auth/react";
import { ReactNode } from "react";

interface AuthProps {
  children: ReactNode;
}

export default function Auth({ children }: AuthProps) {
  const { status } = useSession({ required: true });

  if (status === "loading") {
    return <div>Loading...</div>; // Or a spinner
  }

  return <>{children}</>;
}
