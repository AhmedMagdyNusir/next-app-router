// This is just a simple page in explain the routing.

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "This is the privacy policy page.",
};

export default function PrivacyPolicy() {
  return (
    <main>
      <h1>Privacy Policy</h1>
      <p>This is the privacy policy page.</p>
    </main>
  );
}
