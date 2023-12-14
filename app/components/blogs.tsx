import { Link } from "@remix-run/react";
import type { BlogsDataProps } from "~/interfaces/blogs.interface";
import { formaterDate } from "~/utils/helpers";

const Blogs = ({ blog }: BlogsDataProps) => {
  const { attributes } = blog;
  const { tittle, description, image, url, publishedAt } = attributes;
  console.log(attributes)
  return (
    <article className="post">
      <img
        className="imagen"
        src={image.data.attributes.formats.small.url}
        alt={image.data.attributes.name}
      />
      <div className="contenido">
        <h3>{tittle}</h3>
        <p className="fecha">{formaterDate(publishedAt)}</p>
        <p className="resumen">{description}</p>
        <Link className="enlace" to={`/post/${url}`}>
          Read Article
        </Link>
      </div>
    </article>
  );
};

export default Blogs;
