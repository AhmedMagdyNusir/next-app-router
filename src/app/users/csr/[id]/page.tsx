// Client-side rendering (CSR)

"use client";

import { useEffect, useState } from "react";
import User from "@/components/user";

export default function Page({ params }: { params: { id: string } }) {
  const { id } = params;

  const [user, setUser] = useState<User>();

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/${id}`)
      .then((response) => response.json())
      .then((data) => setUser(data));
  }, [id]);

  return (
    <div>
      <h1>User {id} Details</h1>
      {user && <User user={user} />}
    </div>
  );
}
