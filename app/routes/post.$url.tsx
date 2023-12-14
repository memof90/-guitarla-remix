import type {
  LinksFunction,
  LoaderFunctionArgs,
  MetaFunction,
} from "@remix-run/node";
import { getBlog } from "~/models/blogs.server";
import styles from "../styles/blogs.css";
import { useLoaderData } from "@remix-run/react";
import type { BlogsAttributesProps } from "~/interfaces/blogs.interface";
import { formaterDate } from "~/utils/helpers";

export async function loader({ params }: LoaderFunctionArgs) {
  const { url } = params;
  const blogs = await getBlog(url);
  // Todo: If not find to article show a error
  if (blogs.data.length === 0) {
    throw new Response("", {
      status: 404,
      statusText: "Article not find",
    });
  }
  return blogs;
}

export const meta: MetaFunction<typeof loader> = ({ data }) => {
  const { tittle } = data.data[0].attributes;
  return [
    { title: `GuilarLA - ${tittle}` },
    { description: `GuilarLA detail ours collection Articles - ${tittle}` },
  ];
};

export const links: LinksFunction = () => {
  return [
    {
      rel: "stylesheet",
      href: styles,
    },
  ];
};

const Blog = () => {
  const post = useLoaderData<typeof loader>();
  const { tittle, description, image, publishedAt } = post.data[0]
    .attributes as BlogsAttributesProps;
  return (
    <article className="contenedor post">
      <img
        className="imagen"
        src={image.data.attributes.url}
        alt={image.data.attributes.name}
      />
      <div className="contenido">
        <h3>{tittle}</h3>
        <p className="fecha">{formaterDate(publishedAt)}</p>
        <p className="texto">{description}</p>
      </div>
    </article>
  );
};

export default Blog;
