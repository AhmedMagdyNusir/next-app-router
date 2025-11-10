import Link from "next/link";

export default function Nav() {
  return (
    <>
      <nav style={{ background: "#333", padding: "15px", marginBottom: "10px", display: "flex", gap: "15px" }}>
        <Link href="/">Home</Link>
        <Link href="/privacy-policy">Privacy Policy</Link>
        <Link href="/users">Users</Link>
        <Link href="/users/1">User [id]</Link>
      </nav>
      <nav style={{ background: "#333", padding: "15px", marginBottom: "10px", display: "flex", gap: "15px" }}>
        <Link href="/users/ssg">User Random SSG</Link>
        <Link href="/users/ssg/1">User [id] SSG</Link>
        <span>-</span>
        <Link href="/users/isr">User Random ISR</Link>
        <Link href="/users/isr/1">User [id] ISR</Link>
        <span>-</span>
        <Link href="/users/csr">User Random CSR</Link>
        <Link href="/users/csr/1">User CSR [id]</Link>
        <span>-</span>
        <Link href="/users/ssr">User Random SSR</Link>
        <Link href="/users/ssr/1">User [id] SSR</Link>
      </nav>
    </>
  );
}
