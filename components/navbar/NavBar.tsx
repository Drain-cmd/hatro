import Link from "next/link";
import SignOut from "../auth/SignOut";

export default function NavBar() {
  return (
    <div className="flex bg-green-200 p-5">
      <Link href="/" className="mr-5">
        Home
      </Link>
      <Link href="/users" className="mr-5">
        Users
      </Link>
      <Link href="/dashboard">Dashboard</Link>
      <SignOut />
    </div>
  );
}
