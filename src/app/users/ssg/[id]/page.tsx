// Static Site Generation (SSG)

import User from "@/components/user";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

// Limit the number of static pages generated at build time
export async function generateStaticParams() {
  const allUsers = await fetchAllUsers();

  return allUsers.map((user) => ({
    id: user.id.toString(),
  }));
}

// Prevent dynamic page generation
export const dynamicParams = false;

// Generate metadata for the page
export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata | void> {
  const user = await fetchUser(params.id);
  if (user)
    return {
      title: user.name,
      description: `This is the page for user ${user.name}.`,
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

async function fetchAllUsers(): Promise<User[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users`);
  return res.json();
}

async function fetchUser(id: string): Promise<User | null> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/${id}`);
  if (!res.ok) return null;
  return res.json();
}
