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
  return (
    <Document>
      <Outlet />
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
        <Link className="error-enlace" to="/">Maybe return to Home Page</Link>
      </Document>
    );
  }
}
