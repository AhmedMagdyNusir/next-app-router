import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Users",
  description: "This is the users page.",
};

export default function Page() {
  return (
    <main>
      <h1>Users</h1>
      <p>This is the users page.</p>

      <br />

      <i>Important!</i>
      <p>This page is statically generated (SSG).</p>
    </main>
  );
}
