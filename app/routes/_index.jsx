import { Form, redirect } from "@remix-run/react";
import { users } from "../utils/userStore.server";

export const action = async ({ request }) => {
  const formData = await request.formData();

  users.push({
    id: crypto.randomUUID(), // ✅ REAL unique ID
    name: formData.get("name"),
    age: formData.get("age"),
    mobile: formData.get("mobile"),
    address: formData.get("address"),
  });

  return redirect("/users");
};

export default function Index() {
  return (
    <Form method="post">
      <h2>User Form</h2>

      <input name="name" placeholder="Name" required />
      <br />
      <br />

      <input name="age" placeholder="Age" required />
      <br />
      <br />

      <input name="mobile" placeholder="Mobile" required />
      <br />
      <br />

      <input name="address" placeholder="Address" required />
      <br />
      <br />

      <button type="submit">Submit</button>
    </Form>
  );
}
