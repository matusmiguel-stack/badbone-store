import { Producto } from "./types";
import productosData from "@/data/productos.json";

export function getProductos(): Producto[] {
  return productosData as Producto[];
}

export function getProducto(slug: string): Producto | undefined {
  return (productosData as Producto[]).find((p) => p.slug === slug);
}

export function getProductosByCategoria(categoria: string): Producto[] {
  return (productosData as Producto[]).filter((p) => p.categoria === categoria);
}

export function getDestacados(): Producto[] {
  return (productosData as Producto[]).filter((p) => p.destacado);
}

export function getCategorias(): string[] {
  const cats = (productosData as Producto[]).map((p) => p.categoria);
  return Array.from(new Set(cats));
}
