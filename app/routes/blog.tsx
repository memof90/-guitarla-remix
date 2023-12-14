import type { LinksFunction } from "@remix-run/node";
import styles from "../styles/blogs.css";
import { getBlogs } from "~/models/blogs.server";
import { useLoaderData } from "@remix-run/react";
import GuitarListBlogs from "~/components/guitarsListBlogs";

export function meta() {
  return [
    { title: "GuitarLA - Guitars Store" },
    { description: "GuitarLA - our Guitars collection" },
  ];
}

export const links: LinksFunction = () => {
  return [
    {
      rel: "stylesheet",
      href: styles,
    },
  ];
};

export async function loader() {
  const guitars = await getBlogs();
  return guitars.data;
}

const Blog = () => {
  const blogs = useLoaderData<typeof loader>();
  return (
    <main className="contenedor">
      <GuitarListBlogs blog={blogs} />
    </main>
  );
};

export default Blog;
