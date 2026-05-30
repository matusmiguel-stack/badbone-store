import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getDestacados, getCategorias } from "@/lib/productos";

export default function Home() {
  const destacados = getDestacados();
  const categorias = getCategorias();

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="min-h-[90vh] flex flex-col items-center justify-center text-center px-4 border-b border-white/10">
        <p className="text-xs tracking-[0.4em] text-white/40 uppercase mb-6">
          Accesorios para perros con actitud
        </p>
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter uppercase leading-none mb-8">
          Bad Bone<br />Company
        </h1>
        <p className="text-white/50 text-lg max-w-md mb-10">
          Diseñado para los que se niegan a ser ordinarios. Para tu perro y para vos.
        </p>
        <Link
          href="/productos"
          className="border border-white px-10 py-4 text-sm tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-300"
        >
          Ver colección
        </Link>
      </section>

      {/* Categorías */}
      <section className="max-w-6xl mx-auto px-4 py-24">
        <p className="text-xs tracking-[0.3em] text-white/40 uppercase mb-12">Categorías</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10">
          {categorias.map((cat) => (
            <Link
              key={cat}
              href={`/productos?categoria=${cat}`}
              className="bg-[#0a0a0a] p-8 text-center group hover:bg-white/5 transition-colors"
            >
              <span className="text-sm tracking-widest uppercase text-white/60 group-hover:text-white transition-colors">
                {cat}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Destacados */}
      <section className="max-w-6xl mx-auto px-4 pb-24">
        <p className="text-xs tracking-[0.3em] text-white/40 uppercase mb-12">Destacados</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {destacados.map((p) => (
            <ProductCard key={p.id} producto={p} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            href="/productos"
            className="text-sm tracking-widest uppercase text-white/50 hover:text-white transition-colors border-b border-white/20 pb-1"
          >
            Ver todos los productos →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-4 text-center">
        <p className="text-xs text-white/20 tracking-widest uppercase">
          Bad Bone Company © 2025 — Hecho con actitud
        </p>
        <div className="flex justify-center gap-6 mt-4">
          <a
            href="https://www.instagram.com/badbonecompany/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-white/30 hover:text-white/60 tracking-widest uppercase transition-colors"
          >
            Instagram
          </a>
        </div>
      </footer>
    </div>
  );
}
