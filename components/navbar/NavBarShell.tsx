"use client";

import NavBar from "./NavBar";
import NavBarLoggedOut from "./NavBarLoggedOut";
import { useSessionContext } from "@/app/lib/session/ClientSessionProvider";

export default function NavBarShell() {
  const session = useSessionContext();

  const isLoggedIn = !!session;

  return isLoggedIn ? <NavBar /> : <NavBarLoggedOut />;
}
