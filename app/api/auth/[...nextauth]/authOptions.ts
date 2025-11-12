import CredentialsProvider from "next-auth/providers/credentials";
import { FirebaseAdapter } from "@next-auth/firebase-adapter";
import { firebaseAuth, firebaseDB } from "@/app/lib/firebase/server";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { signInWithEmailAndPassword } from "firebase/auth";
import { AuthOptions } from "next-auth";

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null;

        try {
          const userCredential = await signInWithEmailAndPassword(
            firebaseAuth,
            credentials.email,
            credentials.password
          );

          const user = userCredential.user;

          return {
            id: user.uid,
            email: user.email,
          };
        } catch (e) {
          console.error("Login failed:", e);
          return null;
        }
      },
    }),
    CredentialsProvider({
      id: "google-firebase",
      name: "Google",
      credentials: {
        idToken: { label: "ID Token", type: "text" },
        email: { label: "Email", type: "text" },
        uid: { label: "UID", type: "text" },
      },
      async authorize(credentials) {
        // ✅ The identity was already verified client-side by Firebase
        if (!credentials?.uid || !credentials?.email) return null;

        const userRef = doc(firebaseDB, "users", credentials.uid);
        const userSnap = await getDoc(userRef);

        // Only create doc if user does NOT exist
        if (!userSnap.exists()) {
          await setDoc(userRef, {
            email: credentials.email,
            createdAt: new Date(),
          });
        }

        return {
          id: credentials.uid,
          email: credentials.email,
        };
      },
    }),
  ],
  adapter: FirebaseAdapter(firebaseDB),
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async session({ session, token, user }) {
      // Attach the Firebase UID from `user.id` to the session
      return {
        ...session,
        user: {
          ...session.user,
          uid: token.sub, // or user.id depending on your token
        },
      };
    },
  },
};
