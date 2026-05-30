import Link from "next/link";
import Image from "next/image";
import { Producto } from "@/lib/types";

export default function ProductCard({ producto }: { producto: Producto }) {
  return (
    <Link href={`/productos/${producto.slug}`} className="group block">
      <div className="aspect-square bg-[#141414] border border-white/10 overflow-hidden mb-3 group-hover:border-white/30 transition-colors">
        <Image
          src={producto.imagenes[0]}
          alt={producto.nombre}
          width={400}
          height={400}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div>
        <p className="text-xs text-white/40 uppercase tracking-widest mb-1">
          {producto.categoria}
        </p>
        <h3 className="text-sm font-medium tracking-wide mb-1 group-hover:text-white/80 transition-colors">
          {producto.nombre}
        </h3>
        <p className="text-sm text-white/60">
          ${producto.precio.toLocaleString("es-AR")}
        </p>
      </div>
    </Link>
  );
}
