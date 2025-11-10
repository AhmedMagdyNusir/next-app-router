// Incrimental Static Regeneration (ISR)
// This page will be generated at build time and then re-generated at a set interval.

import User from "@/components/user";
import type { Metadata } from "next";

// Generating metadata for the page
export async function generateMetadata(): Promise<Metadata> {
  const randomUser = await fetchRandomUser();
  return { title: randomUser.name };
}

// The page itself (a server component).
export default async function Page() {
  const randomUser = await fetchRandomUser();

  return (
    <main>
      <h1>User Details</h1>
      <User user={randomUser} />
    </main>
  );
}

// =======================================================================

// Helper functions

// This API simulates a changing data source.
async function fetchRandomUser(): Promise<User> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/random`, {
    next: { revalidate: 10 }, // Here is the point (Revalidation time)
  });
  return res.json();
}
