import { Link, useLocation } from "@remix-run/react";

const Navegation = () => {
  const location = useLocation();
  return (
    <div>
      <nav className="navegacion">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>
          Home
        </Link>
        <Link to="/us" className={location.pathname === "/us" ? "active" : ""}>
          Us
        </Link>
        <Link
          to="/guitars"
          className={location.pathname === "/guitars" ? "active" : ""}
        >
          Store
        </Link>
        <Link
          to="/blog"
          className={location.pathname === "/blog" ? "active" : ""}
        >
          Blog
        </Link>
      </nav>
    </div>
  );
};

export default Navegation;
