import { Link } from "@remix-run/react";
import type { Guitars } from "~/interfaces/guitar.interface"


  

const Guitar = ({guitar}:Guitars) => {
    const {attributes} = guitar;
    const {name, description, price, image, url} = attributes;

  return (
    <div className="guitarra">
        <img src={image.data.attributes.formats.medium.url} alt={image.data.attributes.formats.medium.name} />
      <div className="contenido">
        <h3>{name}</h3>
        <p className="descripcion">{description}</p>
        <p className="precio">${price}</p>
        <Link className="enlace" to={`/guitars/${url}`}>
            See Product
        </Link>
      </div>
    </div>
  )
}

export default Guitar
