import { ReactNode } from "react";
import { getAllCities } from "@/app/actions/cityActions";
import ClientCitiesProvider from "./client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";

interface ServerCitiesProviderProps {
  children: ReactNode;
}

export default async function ServerCitiesProvider({
  children,
}: ServerCitiesProviderProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.uid) {
    // User not logged in, just render children
    return <>{children}</>;
  }
  const cities = await getAllCities();

  return (
    <ClientCitiesProvider cities={cities}>{children}</ClientCitiesProvider>
  );
}
