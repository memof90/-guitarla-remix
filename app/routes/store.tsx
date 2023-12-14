import { getGuitars } from "~/models/guitars.server";
import { useLoaderData } from "@remix-run/react";
import type { LinksFunction } from "@remix-run/node";
import styles from "../styles/guitars.css";
import GuitarList from "~/components/guitarsList";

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
  const guitars = await getGuitars();
  return guitars.data;
}

const Store = () => {
  const guitars = useLoaderData<typeof loader>();

  return (
    <main className="contenedor">
      <GuitarList guitar={guitars} />
    </main>
  );
};

export default Store;
