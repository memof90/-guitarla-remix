import { Outlet } from "@remix-run/react";
import type { LinksFunction } from "@remix-run/node";
import styles from "../styles/guitars.css";

export const links: LinksFunction = () => {
  return [
    {
      rel: "stylesheet",
      href: styles,
    },
  ];
};

const Store = () => {
  return (
    <main className="contenedor">
      <Outlet />
    </main>
  );
};

export default Store;
