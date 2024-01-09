import type {
  LoaderFunctionArgs,
  MetaFunction,
} from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { getGuitar } from "~/models/guitars.server";
import type { AtributtesProps } from "../interfaces/guitar.interface";

export async function loader({ params }: LoaderFunctionArgs) {
  const { guitarsUrl } = params;
  const guitars = await getGuitar(guitarsUrl);
  // Todo: If not find to guitar show a error
  if (guitars.data.length === 0) {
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

const Guitars = () => {
  const guitars = useLoaderData<typeof loader>();
  const { name, price, description, image } = guitars.data[0]
    .attributes as AtributtesProps;
  return (
    <div className="guitarra">
      <img className="iamgen" src={image.data.attributes.url} alt={name} />
      <div className="contenido">
        <h3>{name}</h3>
        <p className="texto">{description}</p>
        <p className="precio">$ {price}</p>
      </div>
    </div>
  );
};

export default Guitars;
