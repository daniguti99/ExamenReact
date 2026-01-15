import { type CartItem, type Product } from "../types";

const API_URL = "http://localhost:3000";

export const getProducts = async (): Promise<Product[]> => {
  // TODO: Implementar llamada a la API (GET /products)
  const response = await fetch(`${API_URL}/products`);

  if(!response.ok) {
    throw new Error("No es posible acceder a los productos de TechStore")
  }

  const data = response.json();

  return data; // Placeholder
};

export const createOrder = async (order: CartItem[]): Promise<void> => {
  // TODO: Implementar llamada a la API (POST /orders)
  const response = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: { "Content-Type" : "application/json" },
    body: JSON.stringify(order)
  });

  if(!response.ok) {
    throw new Error("Error al almacenar el pedido");
  }

  const data = response.json();

  return data;


};