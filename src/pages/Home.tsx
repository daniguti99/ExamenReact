import { useContext, useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productService";
import type { Product } from "../types";
import { CartContext } from "../context/CartContext";

// import { useCart } from "../context/CartContext";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  // const { addToCart } = useCart();

  const ctx = useContext(CartContext);
  
    if(!ctx) return <p>No es posible acceder a los datos</p>
  
    const { addToCart } = ctx;


  useEffect(() => {
    // TODO: Cargar productos al montar el componente
    async function loadProducts() {
      try {
        const productsPromise = await getProducts();
        setProducts(productsPromise);
      } catch (error) {
        throw new Error("No es posible obtener los datos");
      }
    }

    loadProducts();
  }, []);

  return (
    <div className="container">
      <h1>Nuestros Productos</h1>
      <div className="product-grid">
        {/* TODO: Mostramos un ProductCard por cada producto */}
          {products.map((prod) => (
            <ProductCard key={prod.id} product={prod} onAdd={addToCart}/>
          ))}
      </div>
    </div>
  );
}