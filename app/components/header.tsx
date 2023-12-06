import { Link} from "@remix-run/react";
import Logo from "../../public/img/logo.svg";
import Navegation from "./navegation";

const Header = () => {
  return (
    <header className="header">
      <div className="contenedor barra">
        <Link to="/" className="logo">
          <img src={Logo} alt="Logotype" className="logo" />
        </Link>
        <Navegation />
      </div>
    </header>
  );
};

export default Header;
