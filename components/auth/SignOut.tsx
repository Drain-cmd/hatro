"use client";

import { signOut } from "next-auth/react";

export default function NavBar() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className="ml-auto btn btn-error text-white px-4 py-1 rounded"
    >
      Sign Out
    </button>
  );
}
