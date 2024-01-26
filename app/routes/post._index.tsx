import { getBlogs } from "~/models/blogs.server";
import { useLoaderData } from "@remix-run/react";
import GuitarListBlogs from "~/components/guitarsListBlogs";

export function meta() {
  return [
    { title: "GuitarLA - Guitars Store" },
    { description: "GuitarLA - our Guitars collection" },
  ];
}

export async function loader() {
  const guitars = await getBlogs();
  return guitars.data;
}

const Blog = () => {
  const blogs = useLoaderData<typeof loader>();

  return <GuitarListBlogs blog={blogs} />;
};

export default Blog;
