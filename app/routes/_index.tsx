import { useLoaderData } from "@remix-run/react";
import GuitarList from "~/components/guitarsList";
import { getBlogs } from "~/models/blogs.server";
import { getGuitars } from "~/models/guitars.server";
import stylesGuitars from "../styles/guitars.css";
import stylesBlogs from "../styles/blogs.css";
import type { LinksFunction } from "@remix-run/node";
import GuitarListBlogs from "~/components/guitarsListBlogs";

export async function loader() {
  const [guitars, blogs] = await Promise.all([getGuitars(), getBlogs()]);
  // Todo: If not find to article show a error
  if (guitars.data.length === 0 && blogs.data.length === 0) {
    throw new Response("", {
      status: 404,
      statusText: "Article not find",
    });
  }
  return {
    guitars: guitars.data,
    blogs: guitars.data,
  };
}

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
      href: stylesGuitars,
    },
    {
      rel: "stylesheet",
      href: stylesBlogs,
    },
  ];
};

const Index = () => {
  const { guitars, blogs } = useLoaderData<typeof loader>();
  return (
    <>
      <main className="contenedor">
        <GuitarList guitar={guitars} />
      </main>
      <section className="contenedor">
        <GuitarListBlogs blog={blogs} />
      </section>
    </>
  );
};

export default Index;
