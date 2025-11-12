import ServerCitiesProvider from "./lib/cities/server";
import { useSessionContext } from "./lib/session/ClientSessionProvider";

export default function ProvidersComponent({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <ServerCitiesProvider>{children}</ServerCitiesProvider>;
}
