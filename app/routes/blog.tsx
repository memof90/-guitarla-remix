import type { LinksFunction } from "@remix-run/node";
import styles from "../styles/blogs.css";
import { getBlogs } from "~/models/blogs.server";
import { useLoaderData } from "@remix-run/react";
import type { BlogsContentProps } from "~/interfaces/blogs.interface";
import Blogs from "~/components/blogs";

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
  console.log(blogs);
  return (
    <main className="contenedor">
      <h2 className="heading">Blog</h2>
      <div className="blog">
        {blogs.map((blog: BlogsContentProps) => (
          <Blogs key={blog.id} blog={blog} />
        ))}
      </div>
    </main>
  );
};

export default Blog;
