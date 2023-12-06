import type { LinksFunction } from "@remix-run/node";
import imageUs from "../../public/img/nosotros.jpg";
import styles from '../styles/us.css';

export const links: LinksFunction = () => {
  return [
    {
      rel: "stylesheet",
      href: styles
    },
    {
      rel: 'preload',
      href: imageUs,
      as: 'image'
    }
  ];
};

export function meta() {
  return [
    {title: 'GuitarLA - About us'},
    {description: 'sold guitars, blog of music and more...'}
  ];
}

const Us = () => {
  return (
    <main className="contenedor nosotros">
      <h2 className="heading">About Us</h2>
      <div className="contenido">
        <img src={imageUs} alt="us" />
        <div>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. In
            ultrices, nunc at gravida egestas, ex lectus bibendum dui, sit amet
            ornare leo nibh quis velit. Donec in feugiat metus. Orci varius
            natoque penatibus et magnis dis parturient montes, nascetur
            ridiculus mus. 
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. In
            ultrices, nunc at gravida egestas, ex lectus bibendum dui, sit amet
            ornare leo nibh quis velit. Donec in feugiat metus. Orci varius
            natoque penatibus et magnis dis parturient montes, nascetur
            ridiculus mus. Donec rhoncus ante vitae arcu tristique, vitae
            lobortis magna porttitor. Nam est enim, ultrices cursus nisi et,
            tincidunt auctor tortor.
          </p>
        </div>
      </div>
    </main>
  );
};

export default Us;
