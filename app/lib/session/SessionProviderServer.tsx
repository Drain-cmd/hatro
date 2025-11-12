import { getServerSession } from "next-auth";
import { ReactNode } from "react";
import ClientSessionProvider from "./ClientSessionProvider";
import { authOptions } from "../../api/auth/[...nextauth]/authOptions";

interface ServerSessionProviderProps {
  children: ReactNode;
}

export default async function ServerSessionProvider({
  children,
}: ServerSessionProviderProps) {
  // Fetch session on the server
  const session = await getServerSession(authOptions);

  // Pass it down to client provider
  return (
    <ClientSessionProvider session={session}>{children}</ClientSessionProvider>
  );
}
