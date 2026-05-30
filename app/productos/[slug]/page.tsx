import { getProducto, getProductos } from "@/lib/productos";
import { notFound } from "next/navigation";
import Image from "next/image";
import AddToCartButton from "@/components/AddToCartButton";

export async function generateStaticParams() {
  return getProductos().map((p) => ({ slug: p.slug }));
}

export default async function ProductoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const producto = getProducto(slug);
  if (!producto) notFound();

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Imagen */}
          <div className="aspect-square bg-[#141414] border border-white/10">
            <Image
              src={producto.imagenes[0]}
              alt={producto.nombre}
              width={600}
              height={600}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <p className="text-xs tracking-widest uppercase text-white/40 mb-3">
              {producto.categoria}
            </p>
            <h1 className="text-4xl font-bold tracking-tighter uppercase mb-4">
              {producto.nombre}
            </h1>
            <p className="text-3xl font-light mb-6">
              ${producto.precio.toLocaleString("es-AR")}
            </p>
            <p className="text-white/60 leading-relaxed mb-8">
              {producto.descripcion}
            </p>

            <AddToCartButton producto={producto} />

            <p className="text-xs text-white/30 mt-4">
              Stock disponible: {producto.stock} unidades
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
