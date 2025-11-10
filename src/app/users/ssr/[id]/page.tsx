// Server-Side Rendering (SSR)

import User from "@/components/user";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

// Generate metadata for the page
export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const user = await fetchUser(params.id);
  if (user)
    return {
      title: user.name,
      description: `This is the page for user ${user.name}.`,
    };
  else
    return {
      title: "User Not Found",
      description: "The user you are looking for does not exist.",
    };
}

// The page itself (a server component)
export default async function Page({ params }: { params: { id: string } }) {
  const user = await fetchUser(params.id);
  if (!user) return notFound();

  return (
    <main>
      <h1>User Details</h1>
      <User user={user} />
    </main>
  );
}

// =======================================================================

// Helper functions

async function fetchUser(id: string): Promise<User | null> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/${id}`, {
    cache: "no-store", // Here is the point
  });
  if (!res.ok) return null;
  return res.json();
}
