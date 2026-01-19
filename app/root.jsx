import { Links, Outlet } from "@remix-run/react";

export default function App() {
  return (
    <html>
      <head>
        <title>Remix Project</title>
        <Links />
      </head>
      <body>
        <h1>Remix Project</h1>
        <Outlet />
      </body>
    </html>
  );
}
