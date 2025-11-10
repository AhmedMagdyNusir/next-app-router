import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "User Not Found",
  description: "This user does not exist.",
};

export default function Page() {
  return <h1>User Not Found</h1>;
}
