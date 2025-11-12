import Link from "next/link";
import Auth from "../components/Auth";

export default function Home() {
  return (
    <>
      <h1>Hello world</h1>
      <Link href="/users">Users</Link>

      <h1 className="title">RPG PLAYER</h1>
      <Auth />
    </>
  );
}
