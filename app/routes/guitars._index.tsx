import { getGuitars } from "~/models/guitars.server";
import { useLoaderData } from "@remix-run/react";
import GuitarList from "~/components/guitarsList";

export function meta() {
  return [
    { title: "GuitarLA - Guitars Store" },
    { description: "GuitarLA - our Guitars collection" },
  ];
}

export async function loader() {
  const guitars = await getGuitars();
  return guitars.data;
}

const Store = () => {
  const guitars = useLoaderData<typeof loader>();

  return <GuitarList guitar={guitars} />;
};

export default Store;
