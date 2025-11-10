import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "This page does not exist.",
};

export default function Page() {
  return <h1>404 - Page Not Found</h1>;
}
