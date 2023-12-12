import type {
  LinksFunction,
  LoaderFunctionArgs,
  MetaFunction,
} from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { getGuitar } from "~/models/guitars.server";
import styles from "../styles/guitars.css";
import type { AtributtesProps } from "../interfaces/guitar.interface";

export async function loader({ params }: LoaderFunctionArgs) {
  const { guitarsUrl } = params;
  const guitars = await getGuitar(guitarsUrl);
  // Todo: If not find to guitar show a error
  if (guitars.data.length === 0) {
    console.log('vacio');
    throw new Response("", {
      status: 404,
      statusText: "Guitar not find",
    });
  }
  return guitars;
}
export const meta: MetaFunction<typeof loader> = ({ data }) => {
  const { name } = data.data[0].attributes;
  return [
    { title: `GuilarLA - ${name}` },
    { description: `GuilarLA detail ours collection - ${name}` },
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


const Guitars = () => {
  const guitars = useLoaderData<typeof loader>();
  const { name, price, description, image } = guitars.data[0]
    .attributes as AtributtesProps;
  return (
    <main className="contenedor guitarra">
      <img className="iamgen" src={image.data.attributes.url} alt={name} />
      <div className="contenido">
        <h3>{name}</h3>
        <p className="texto">{description}</p>
        <p className="precio">$ {price}</p>
      </div>
    </main>
  );
};

export default Guitars;
