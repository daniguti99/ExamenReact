import { useContext } from "react";
import { Link, Outlet } from "react-router-dom";
import { CartContext } from "../context/CartContext";
// import { useCart } from "../context/CartContext";

export default function Navbar() {
  // TODO: Obtener items del carrito para mostrar el contador real
  const cartCount = 0; 

  const ctx = useContext(CartContext);
    
  if(!ctx) return <p>No es posible acceder a los datos</p>
    
  const { cart } = ctx;

  return (
    <>
      <nav>
        {/* TODO: Enlace a la página principal con el texto 'TechStore 🛒' */}
        <Link to={"/"}>Home</Link>
        <div>
          {/* Enlace al carrito con el texto 'Carrito <span>Aquí poner el número de productos en el carrito</span>'  */}
          <Link to={"/cart"}>Cart</Link>
        </div>
        <div>
          <label>Productos en cesta: {cart.length}</label>
        </div>
      </nav>
      <Outlet/>
    </>
  );
}