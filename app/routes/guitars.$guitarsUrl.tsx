import { useState } from 'react'
import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { useLoaderData, useOutletContext } from "@remix-run/react";
import { getGuitar } from "~/models/guitars.server";
import type { AddShopingCar, AtributtesProps, SelectGuitar } from "../interfaces/guitar.interface";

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
  const { addShopingCar } = useOutletContext<AddShopingCar>();
  const [quanity, setQuanity] = useState(0);
  const guitars = useLoaderData<typeof loader>();
  const { name, price, description, image } = guitars.data[0]
    .attributes as AtributtesProps;

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      if (quanity < 1) {
        alert('you must be a select quanity');
        return
      }

      const selectGuitar: SelectGuitar = {
        id: guitars.data[0].id,
        image: image.data.attributes.url,
        name,
        price,
        quanity
      }
      addShopingCar(selectGuitar);
    }

  return (
    <div className="guitarra">
      <img className="iamgen" src={image.data.attributes.url} alt={name} />
      <div className="contenido">
        <h3>{name}</h3>
        <p className="texto">{description}</p>
        <p className="precio">$ {price}</p>

        <form  onSubmit={handleSubmit} className="formulario">
          <label htmlFor="cantidad">Quantity</label>

          <select 
          onChange={e => setQuanity(parseInt(e.target.value))}
          name="Quantity"
          id="cantidad"
          >
            <option value="0">-- Select --</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
          
          <input type="submit" value="Add to shopping car" />
        </form>
      </div>
    </div>
  );
};

export default Guitars;
