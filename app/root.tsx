import { useEffect, useState } from "react";
import type { LinksFunction, MetaFunction } from "@remix-run/node";
import { type ReactNode } from "react";
import {
  Meta,
  Links,
  Outlet,
  Scripts,
  LiveReload,
  useRouteError,
  isRouteErrorResponse,
  Link,
} from "@remix-run/react";
import globalStylesheetUrl from "./styles/index.css";
import Header from "./components/header";
import Footer from "./components/footer";
import type { SelectGuitar } from "./interfaces/guitar.interface";

interface Props {
  children?: ReactNode;
}

export const meta: MetaFunction = ({ data }) => {
  if (!data) {
    return [
      { charset: "UTF-8" },
      { title: "GuitarLA - Guitar not find" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
    ];
  }

  return [
    { charset: "UTF-8" },
    { title: "GuitarLA - Remix" },
    { name: "viewport", content: "width=device-width, initial-scale=1.0" },
  ];
};

export const links: LinksFunction = () => {
  return [
    {
      rel: "stylesheet",
      href: "https://necolas.github.io/normalize.css/8.0.1/normalize.css",
    },
    { rel: "stylesheet", href: globalStylesheetUrl },
    { rel: "preconnect", href: "https://fonts.googleapis.com" },
    {
      rel: "preconnect",
      href: "https://fonts.gstatic.com",
      crossOrigin: "anonymous",
    },
    {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&family=Outfit:wght@400;700;900&display=swap",
    },
  ];
};

export default function App() {
  const shoppingCarLS: SelectGuitar[] = typeof window !== "undefined" ? JSON.parse(localStorage.getItem('shoppingCar') || "") ?? [] : [];
  const [shopingCar, setShopingCar] = useState<SelectGuitar[]>(shoppingCarLS);

  useEffect(() => {
    if (typeof window !== 'undefined') {
    if(shopingCar?.length === 0) return;
    localStorage.setItem('shoppingCar', JSON.stringify(shopingCar))
    }
  }, [shopingCar])

  const addShopingCar = (selectGuitar: SelectGuitar) => {
    if (shopingCar.some((guitarState) => guitarState.id === selectGuitar.id)) {
      // TODO: Iterable to array and identifier the element duplicaited
      const updateShoppingCar = shopingCar.map((guitarState) => {
        if (guitarState.id === selectGuitar.id) {
          // TODO: added Quanity
          guitarState.quanity = selectGuitar.quanity;
        }
        return guitarState
      });
      setShopingCar(updateShoppingCar);
    } else {
      // TODO: Add new element, add element to shopping car
      setShopingCar([...shopingCar, selectGuitar]);
    }
  };

  const updateQuanityShoppingCar = (guitar: SelectGuitar) => {
    const shoppingCarUpdate  = shopingCar.map(guitarState => {
      if (guitarState.id === guitar.id) {
        guitarState.quanity = guitar.quanity
      }
      return guitarState;
    })

    setShopingCar(shoppingCarUpdate);
  }

  const removeGuitarToShoppingCar = (id: number) => {
    const shoppingCarUpdate = shopingCar.filter(guitarStateId => guitarStateId.id !== id);
    setShopingCar(shoppingCarUpdate);
  }

  return (
    <Document>
      <Outlet
        context={{
          addShopingCar,
          shopingCar,
          updateQuanityShoppingCar,
          removeGuitarToShoppingCar
        }}
      />
    </Document>
  );
}

function Document({ children }: Props) {
  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <Scripts />
        <LiveReload />
      </body>
    </html>
  );
}

/* Manage Custom Erros */

export function ErrorBoundary() {
  const error = useRouteError();

  // when true, this is what used to go to `CatchBoundary`
  if (isRouteErrorResponse(error)) {
    return (
      <Document>
        <p className="error">
          {error.status} {error.statusText}
        </p>
        <Link className="error-enlace" to="/">
          Maybe return to Home Page
        </Link>
      </Document>
    );
  }
}
