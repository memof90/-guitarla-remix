import { getGuitars } from "~/models/guitars.server";
import { useLoaderData } from "@remix-run/react";
import type { LinksFunction } from "@remix-run/node";
import styles from '../styles/guitars.css';
import Guitar from "~/components/guitar";
import type { GuitarProps } from "~/interfaces/guitar.interface";

export function meta() {
  return [
    {title: 'GuitarLA - Guitars Store'},
    {description: 'GuitarLA - our Guitars collection'}
  ];
}

export const links: LinksFunction = () => {
  return [
    {
      rel: "stylesheet",
      href: styles
    },
  ];
};

export async function loader() {
  const guitars = await getGuitars();
  return guitars.data;
}

const Store = () => {
  const guitars = useLoaderData<typeof loader>();

  return (
    <main className="contenedor">
      <h2 className="heading">About us Collection daily</h2>

      {guitars?.length && (
        <div className="guitarras-grid">
          {guitars?.map((guitar: GuitarProps) => (
            <Guitar key={guitar.id} guitar={guitar} />
          ))}
        </div>
      )}
    </main>
  );
};

export default Store;
