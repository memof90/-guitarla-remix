import type { LinksFunction } from "@remix-run/node";
import styles from "../styles/blogs.css";
import { Outlet } from "@remix-run/react";

export const links: LinksFunction = () => {
  return [
    {
      rel: "stylesheet",
      href: styles,
    },
  ];
};

const Blog = () => {
  return (
    <main className="contenedor">
        <Outlet />
    </main>
  );
};

export default Blog;
