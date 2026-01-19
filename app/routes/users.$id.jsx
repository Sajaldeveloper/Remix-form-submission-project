import { useLoaderData, Link } from "@remix-run/react";
import { users } from "../utils/userStore.server";

export const loader = async ({ params }) => {
  return users.find((u) => u.id === params.id) || null;
};

export default function UserDetails() {
  const user = useLoaderData();

  if (!user) return <p>User not found</p>;

  return (
    <div
      style={{ marginTop: "20px", border: "1px solid #000", padding: "10px" }}
    >
      <h2>User Details</h2>
      <p>
        <b>Name:</b> {user.name}
      </p>
      <p>
        <b>Age:</b> {user.age}
      </p>
      <p>
        <b>Mobile:</b> {user.mobile}
      </p>
      <p>
        <b>Address:</b> {user.address}
      </p>
      <p>
        <b>ID:</b> {user.id}
      </p>

      <Link to="/users">Back</Link>
    </div>
  );
}
