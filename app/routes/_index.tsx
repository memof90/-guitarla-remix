import { useLoaderData } from "@remix-run/react";
import GuitarList from "~/components/guitarsList";
import { getBlogs } from "~/models/blogs.server";
import { getGuitars } from "~/models/guitars.server";
import stylesGuitars from "../styles/guitars.css";
import stylesBlogs from "../styles/blogs.css";
import stylesCourses from "../styles/course.css";
import type { LinksFunction } from "@remix-run/node";
import GuitarListBlogs from "~/components/guitarsListBlogs";
import { getCourse } from "~/models/course.server";
import Course from "~/components/course";

export async function loader() {
  const [guitars, blogs, courses] = await Promise.all([getGuitars(), getBlogs(), getCourse()]);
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
    courses: courses.data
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
    {
      rel: "stylesheet",
      href: stylesCourses,
    },
  ];
};

const Index = () => {
  const { guitars, blogs, courses } = useLoaderData<typeof loader>();
  return (
    <>
      <main className="contenedor">
        <GuitarList guitar={guitars} />
      </main>
      <Course attributes={courses.attributes}/>
      <section className="contenedor">
        <GuitarListBlogs blog={blogs} />
      </section>
    </>
  );
};

export default Index;
