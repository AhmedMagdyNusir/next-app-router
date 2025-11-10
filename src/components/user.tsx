export default function User({ user }: { user: User }) {
  return (
    <div style={{ padding: "20px", margin: "10px", backgroundColor: "#1f1f1f" }}>
      <p>ID: {user.id}</p>
      <p>Name: {user.name}</p>
    </div>
  );
}
