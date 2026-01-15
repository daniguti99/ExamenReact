// import { useCart } from "../context/CartContext";
// import { createOrder } from "../services/productService";

import { createContext, useContext, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import { createOrder } from "../services/productService";

export default function Cart() {
  // TODO: Consumir el contexto
  // const cart: any[] = []; 
  let total = 0;

  
  const ctx = useContext(CartContext);
  
  if(!ctx) return <p>No es posible acceder a los datos</p>
  
  const { cart, removeFromCart } = ctx;
  
  cart.map((prod) => {
    total+=prod.price*prod.quantity;
  }
  )
  
  const handleCheckout = async () => {
    // TODO: Llamar al servicio createOrder y limpiar carrito

    try {
      await createOrder(cart);
      alert("Pedido guardado con éxito");
    } catch (error) {
      throw new Error("Error");
    }

  };

  if (cart.length === 0) return <div className="container"><h2>El carrito está vacío 😢</h2></div>;

  return (
    <>
      <div className="container">
        <h2>Tu Carrito</h2>
        <table className="cart-table">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Precio</th>
              <th>Cantidad</th>
              <th>Subtotal</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {/* TODO: Renderizar items del carrito */}
            {cart.map((prod) => 
              <tr key={prod.id}>
                <td>{prod.name}</td>
                <td>{prod.price}</td>
                <td>{prod.quantity}</td>
                <td>{prod.quantity*prod.price}</td>
                <td><button onClick={() => removeFromCart(prod.id)}>Eliminar</button></td>
              </tr>
            )}
            <tr>
                
            </tr>
            <tr>
              
              <td colSpan={5}>{cart.length === 0 && "No hay items todavía..."}</td>
            </tr>

            <tr>
              
            </tr>
          </tbody>
        </table>

        <div className="total">Total: {total} €</div>
        <button className="btn-checkout" onClick={handleCheckout}>Finalizar Compra</button>
      </div>
    </>
  );
}