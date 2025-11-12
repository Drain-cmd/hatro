"use client";

import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { signIn } from "next-auth/react";
import { firebaseAuth } from "@/app/lib/firebase/client";

export default function GoogleLoginButton() {
  async function handleGoogleLogin() {
    try {
      const provider = new GoogleAuthProvider();
      const { user } = await signInWithPopup(firebaseAuth, provider);

      await signIn("google-firebase", {
        idToken: user.getIdToken(),
        email: user.email,
        uid: user.uid,
        redirect: true,
        callbackUrl: "/users",
      });
    } catch (err) {
      console.error("Google login failed:", err);
    }
  }

  return (
    <button onClick={handleGoogleLogin} className="btn btn-outline w-full">
      Continue with Google
    </button>
  );
}
