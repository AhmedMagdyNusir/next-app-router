// Server-Side Rendering (SSR)
// This page is rendered on the server side and the result is sent to the client.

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
    cache: "no-store", // Here is the point
  });
  return res.json();
}
