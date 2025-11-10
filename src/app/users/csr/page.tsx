// Client-side rendering (CSR)

"use client"; // Client Component allows us to use hooks and fetch data on the client side.

import { useEffect, useState } from "react";
import User from "@/components/user";

export default function Page() {
  const [user, setUser] = useState<User>();

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/random`)
      .then((response) => response.json())
      .then((data) => setUser(data));
  }, []);

  return (
    <main>
      <h1>User Details</h1>
      {user && <User user={user} />}
    </main>
  );
}
