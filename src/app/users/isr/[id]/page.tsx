// Incremental Static Regeneration (ISR)

import User from "@/components/user";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

// Here is the point (Revalidation time)
export const revalidate = 10; // We can revalidate the entire page instead of just the data within fetch function.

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
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/${id}`);
  if (!res.ok) return null;
  return res.json();
}

// =======================================================================

/*

But there are some note:

1. If a user is deleted from the database, it will still be displayed on the page even after the revalidation period.
2. When building, This page appears in the build log as a (ƒ (Dynamic) server-rendered on demand) page.

Solutions for number 1: 
  - We can revalidate paths. (See the revalidate route handler "src/app/api/revalidate/route.ts") + See https://nextjs.org/docs/app/api-reference/functions/revalidatePath

Solution for both number 1 and 2:
  - We can use the generateStaticParams function to generate a list of all user IDs. (This generates a static page for each user ID.)

*/
