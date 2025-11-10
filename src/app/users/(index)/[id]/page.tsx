// Generate Metadata for the page
export async function generateMetadata({ params }: { params: { id: string } }) {
  const { id } = params;

  return {
    title: `User ${id} Page`,
    description: `This is the page for user ${id}.`,
  };
}

// The page itself (Server Component)
export default function Page({ params }: { params: { id: string } }) {
  const { id } = params;

  return (
    <main>
      <h1>User {id}</h1>
      <p>This is the user {id} page.</p>

      <br />

      <i>Important!</i>
      <p>This page is dynamically generated (SSR).</p>
    </main>
  );
}
