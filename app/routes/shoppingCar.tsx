import type { LinksFunction } from "@remix-run/node";
import styles from "../styles/shoppingCar.css";
import { useOutletContext } from "@remix-run/react";
import type { AddShopingCar } from "~/interfaces/guitar.interface";
import { useState, useEffect } from "react";
import { ClientOnly } from "remix-utils/client-only";

export function meta() {
  return [
    { title: "GuitarLA - Guitars Shopping Car" },
    { description: "GuitarLA - our Shopping" },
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

const ShoppingCar = () => {
  const [totalShoppingCar, setTotalShoppingCar] = useState<number>(0);
  const { shopingCar, updateQuanityShoppingCar, removeGuitarToShoppingCar } =
    useOutletContext<AddShopingCar>();

  useEffect(() => {
    const totalPrice = shopingCar.reduce(
      (total, product) => total + product.quanity * product.price!,
      0
    );
    setTotalShoppingCar(totalPrice);
  }, [shopingCar]);

  return (
    <ClientOnly fallback={"Loading..."}>
      {() => (
        <main className="contenedor">
          <h1 className="heading">Shopping Car</h1>
          <div className="container">
            <div className="carrito">
              <h2>Articules</h2>
              {shopingCar?.length === 0
                ? "shopping car empty"
                : shopingCar?.map((shoppingCarState) => (
                    <div key={shoppingCarState.id} className="producto">
                      <div>
                        <img
                          src={shoppingCarState.image}
                          alt={shoppingCarState.name}
                        />
                      </div>
                      <div>
                        <p className="nombre">{shoppingCarState.name}</p>
                        <p className="">Quanity:</p>
                        <select
                          className="select"
                          name=""
                          id=""
                          onChange={(e) =>
                            updateQuanityShoppingCar({
                              quanity: parseInt(e.target.value),
                              id: shoppingCarState.id,
                            })
                          }
                          value={shoppingCarState.quanity}
                        >
                          <option value="1">1</option>
                          <option value="2">2</option>
                          <option value="3">3</option>
                          <option value="4">4</option>
                          <option value="5">5</option>
                        </select>
                        <p className="precio">
                          $ <span>{shoppingCarState.price}</span>
                        </p>
                        <p className="subtotal">
                          Subtotal: ${" "}
                          <span>
                            {shoppingCarState.quanity * shoppingCarState.price!}
                          </span>
                        </p>
                      </div>
                      <button
                        type="button"
                        className="btn_eliminar"
                        onClick={() =>
                          removeGuitarToShoppingCar(shoppingCarState.id)
                        }
                      >
                        X
                      </button>
                    </div>
                  ))}
            </div>
            <aside className="resumen">
              <h3>Summary Delivery</h3>
              <p>Total to pay: $ {totalShoppingCar}</p>
            </aside>
          </div>
        </main>
      )}
    </ClientOnly>
  );
};

export default ShoppingCar;
