"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import ProductCard from "@/components/ProductCard";
import { getProductos, getCategorias } from "@/lib/productos";
import Link from "next/link";

function CatalogoContent() {
  const searchParams = useSearchParams();
  const categoriaFiltro = searchParams.get("categoria");
  const todos = getProductos();
  const categorias = getCategorias();

  const productos = categoriaFiltro
    ? todos.filter((p) => p.categoria === categoriaFiltro)
    : todos;

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tighter uppercase mb-8">
            {categoriaFiltro ? categoriaFiltro : "Todos los productos"}
          </h1>

          {/* Filtros */}
          <div className="flex gap-2 flex-wrap">
            <Link
              href="/productos"
              className={`px-4 py-2 text-xs tracking-widest uppercase border transition-colors ${
                !categoriaFiltro
                  ? "border-white bg-white text-black"
                  : "border-white/20 text-white/50 hover:border-white/50"
              }`}
            >
              Todos
            </Link>
            {categorias.map((cat) => (
              <Link
                key={cat}
                href={`/productos?categoria=${cat}`}
                className={`px-4 py-2 text-xs tracking-widest uppercase border transition-colors ${
                  categoriaFiltro === cat
                    ? "border-white bg-white text-black"
                    : "border-white/20 text-white/50 hover:border-white/50"
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {productos.map((p) => (
            <ProductCard key={p.id} producto={p} />
          ))}
        </div>

        {productos.length === 0 && (
          <p className="text-white/30 text-center py-24">No hay productos en esta categoría.</p>
        )}
      </div>
    </div>
  );
}

export default function ProductosPage() {
  return (
    <Suspense>
      <CatalogoContent />
    </Suspense>
  );
}
