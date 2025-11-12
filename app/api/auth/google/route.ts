import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { idToken, email, uid } = await req.json();

  if (!idToken || !email || !uid) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  // ✅ Call NextAuth internally
  return NextResponse.json({ idToken, email, uid });
}
