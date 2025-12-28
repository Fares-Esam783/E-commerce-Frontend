import { Product } from "@/types";

const BASE_URL = "https://fakestoreapi.com";

// Fetch all products
export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${BASE_URL}/products`);
  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }
  return response.json();
}

// Fetch a single product by ID
export async function getProduct(id: number): Promise<Product> {
  const response = await fetch(`${BASE_URL}/products/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch product with id ${id}`);
  }
  return response.json();
}

// Fetch all categories
export async function getCategories(): Promise<string[]> {
  const response = await fetch(`${BASE_URL}/products/categories`);
  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }
  return response.json();
}

// Fetch products by category
export async function getProductsByCategory(
  category: string
): Promise<Product[]> {
  const response = await fetch(
    `${BASE_URL}/products/category/${encodeURIComponent(category)}`
  );
  if (!response.ok) {
    throw new Error(`Failed to fetch products in category ${category}`);
  }
  return response.json();
}

// Fetch limited products
export async function getLimitedProducts(limit: number): Promise<Product[]> {
  const response = await fetch(`${BASE_URL}/products?limit=${limit}`);
  if (!response.ok) {
    throw new Error("Failed to fetch limited products");
  }
  return response.json();
}
