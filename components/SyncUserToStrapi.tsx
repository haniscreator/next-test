"use client";

import { useUser } from "@clerk/nextjs";
import { useEffect } from "react";
import SyncUserToStrapi from "@/components/SyncUserToStrapi";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337/api";
const STRAPI_TOKEN = process.env.NEXT_PUBLIC_STRAPI_TOKEN || "";

export default function SyncUserToStrapi() {
  const { isSignedIn, user } = useUser();

  useEffect(() => {
    const syncUser = async () => {
      if (!isSignedIn || !user) return;

      const name = user.fullName || user.username || "Unnamed User";
      const email = user.primaryEmailAddress?.emailAddress;
      const picture = user.imageUrl;

      if (!email) return;

      try {
        // 🔎 Check if user already exists
        const checkRes = await fetch(
          `${STRAPI_URL}/user-lists?filters[email][$eq]=${encodeURIComponent(email)}`,
          {
            headers: { Authorization: `Bearer ${STRAPI_TOKEN}` },
          }
        );
        const checkData = await checkRes.json();
        const existing = checkData?.data?.[0];

        if (existing) {
          await fetch(`${STRAPI_URL}/user-lists/${existing.id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${STRAPI_TOKEN}`,
            },
            body: JSON.stringify({ data: { name, email, picture } }),
          });
          console.log("✅ Updated user in Strapi:", email);
        } else {
          await fetch(`${STRAPI_URL}/user-lists`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${STRAPI_TOKEN}`,
            },
            body: JSON.stringify({ data: { name, email, picture } }),
          });
          console.log("✅ Created new user in Strapi:", email);
        }
      } catch (err) {
        console.error("❌ Failed to sync user:", err);
      }
    };

    syncUser();
  }, [isSignedIn, user]);

  return null;
}
