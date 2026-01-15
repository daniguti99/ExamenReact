import { useContext } from "react";
import type { Product } from "../types";
import { CartContext } from "../context/CartContext";



interface Props {
  product: Product;
  onAdd: (product: Product) => void;
}

export default function ProductCard({ product, onAdd }: Props) {

  const ctx = useContext(CartContext);

  if(!ctx) return <p>No es posible acceder a los datos</p>

  const { addToCart } = ctx;


  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.price} €</p>
      <button onClick={() => onAdd(product)}>Añadir al Carrito</button>
    </div>
  );
}