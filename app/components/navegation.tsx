import { Link, useLocation } from "@remix-run/react";
import shoopingCar from '../../public/img/carrito.png';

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
          to="/post"
          className={location.pathname === "/post" ? "active" : ""}
        >
          Blog
        </Link>
        <Link
          to="/shoppingCar"
        >
          <img src={shoopingCar} alt="shoppingCar" />
        </Link>
      </nav>
    </div>
  );
};

export default Navegation;
