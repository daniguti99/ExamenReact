import { createContext, useContext, useState, type ReactNode } from "react";
import type { CartItem, Product } from "../types";
import { createOrder } from "../services/productService";


interface CartContextType {
  // TODO: Define el tipo del contexto
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
}

export const CartContext = createContext<CartContextType | null>(null);


export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);


  const addToCart = (product: Product) => {
    // TODO: Implementar lógica
    // 1. Verificar si el producto ya está en el carrito
    // 2. Si está, incrementar quantity
    // 3. Si no está, añadirlo con quantity: 1
    const exists = cart.some((prod) => prod.id === product.id);

    if(exists) {
      // const finalList: CartItem = cart.find((prod) => prod.id === product.id ? prod.quantity++ : prod);
      // setCart(finalList);
    } else {
      const newProduct: CartItem = {...product, quantity: 1}
      setCart((prev) => [...prev, newProduct])
    }

    console.log("Añadir al carrito:", product);
    }


  const removeFromCart = (id: string) => {
    // TODO: Implementar lógica para eliminar producto
    const finalList = cart.filter((prod) => prod.id !== id);
    setCart(finalList);
  };

  // TODO: Calcular el total real
  
//  let totalMoney = 0
//   cart.map((prod) => {
//     totalMoney+=prod.quantity*prod.price;
//   })



  return (
    // TODO: Proveer el contexto con los valores necesarios
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};