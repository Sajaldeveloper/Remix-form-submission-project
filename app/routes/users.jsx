import {
  useLoaderData,
  Link,
  Outlet,
  Form,
  useSearchParams,
} from "@remix-run/react";
import { users } from "../utils/userStore.server";

export const loader = async ({ request }) => {
  const url = new URL(request.url);
  const search = url.searchParams.get("search");

  let foundUser = null;

  if (search) {
    foundUser = users.find(
      (u) => u.id === search || u.name.toLowerCase() === search.toLowerCase(),
    );
  }

  return {
    users,
    foundUser,
  };
};

export default function Users() {
  const { users, foundUser } = useLoaderData();
  const [searchParams] = useSearchParams();

  return (
    <div>
      <h2>User List</h2>

      {/* 🔍 NEW SEARCH FORM */}
      <Form method="get">
        <input
          name="search"
          placeholder="Enter Name or Unique ID"
          defaultValue={searchParams.get("search") || ""}
        />
        <button type="submit">Show User</button>
      </Form>

      <br />

      {/* 🔎 SEARCH RESULT */}
      {searchParams.get("search") && (
        <div style={{ border: "1px solid black", padding: "10px" }}>
          <h3>Search Result</h3>

          {foundUser ? (
            <>
              <p>
                <b>Name:</b> {foundUser.name}
              </p>
              <p>
                <b>Age:</b> {foundUser.age}
              </p>
              <p>
                <b>Mobile:</b> {foundUser.mobile}
              </p>
              <p>
                <b>Address:</b> {foundUser.address}
              </p>
              <p>
                <b>ID:</b> {foundUser.id}
              </p>
            </>
          ) : (
            <p>User not found</p>
          )}
        </div>
      )}

      <hr />

      {/* 📋 USER TABLE */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Unique ID</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.id}</td>
              <td>
                <Link to={`/users/${u.id}`}>Show</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 👇 DETAILS FROM /users/:id */}
      <Outlet />
    </div>
  );
}
