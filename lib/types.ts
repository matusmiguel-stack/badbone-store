export interface Producto {
  id: string;
  slug: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  stock: number;
  imagenes: string[];
  tallas: string[];
  destacado: boolean;
}

export interface CartItem {
  producto: Producto;
  talla: string;
  cantidad: number;
}
