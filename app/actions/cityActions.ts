"use server";

import { getServerSession } from "next-auth";
import { doc, collection, addDoc, getDoc, getDocs } from "firebase/firestore";
import { firebaseDB } from "@/app/lib/firebase/server";
import { authOptions } from "../api/auth/[...nextauth]/authOptions";
import { unstable_cache as cache, revalidateTag } from "next/cache";
import { ICity } from "@/types/cities";

export async function createFirstCity() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.uid) throw new Error("Not authenticated");

  const uid = session.user.uid;

  const userRef = doc(firebaseDB, "users", uid);

  await addDoc(collection(userRef, "cities"), {
    name: "Starter City",
    createdAt: Date.now(),
    resources: {
      wood: 100,
      metal: 100,
      stone: 100,
      crystals: 0,
      money: 0,
    },
    buildings: {
      senat: 0,
      academy: 0,
      casern: 0,
      woodcutter: 0,
      ironmine: 0,
      stonemine: 0,
      trader: 0,
      wall: 0,
      storage: 0,
      grotto: 0,
      temple: 0,
    },
    units: {
      footSoldier: 0,
      cavalry: 0,
      bower: 0,
      montedBow: 0,
      spear: 0,
      mountedSpear: 0,
      gladiator: 0,
      crossbower: 0,
      catapult: 0,
      troll: 0,
    },
  });

  await addDoc(collection(userRef, "divinity"), {
    fire: 0,
    water: 0,
    earth: 0,
    air: 0,
    physical: 0,
  });

  revalidateTag("cities", "max");
}

export async function getAllCities() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.uid) {
    throw new Error("Not authenticated");
  }

  const uid = session.user.uid;

  // ✅ Return the cached function
  return getCachedCities(uid);
}

/**
 * ✅ Cached function (5 min TTL)
 */
const getCachedCities = cache(
  async (uid: string) => {
    const citiesRef = collection(firebaseDB, "users", uid, "cities");
    const snapshot = await getDocs(citiesRef);

    const cities: Record<string, ICity> = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as ICity),
    }));

    return cities;
  },
  ["cities-cache"],
  { revalidate: 300, tags: ["cities"] } // 5 minutes = 300 seconds
);
