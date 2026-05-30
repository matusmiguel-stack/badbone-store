"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { Producto } from "@/lib/types";

export default function AddToCartButton({ producto }: { producto: Producto }) {
  const { addItem } = useCart();
  const [tallaSeleccionada, setTallaSeleccionada] = useState(producto.tallas[0]);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(producto, tallaSeleccionada);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="flex flex-col gap-4">
      {producto.tallas.length > 1 && (
        <div>
          <p className="text-xs tracking-widest uppercase text-white/40 mb-3">Talla</p>
          <div className="flex gap-2 flex-wrap">
            {producto.tallas.map((t) => (
              <button
                key={t}
                onClick={() => setTallaSeleccionada(t)}
                className={`w-12 h-12 text-xs border transition-colors ${
                  tallaSeleccionada === t
                    ? "border-white bg-white text-black"
                    : "border-white/20 text-white/60 hover:border-white/50"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={handleAdd}
        className="w-full py-4 bg-white text-black text-sm tracking-[0.2em] uppercase font-medium hover:bg-white/90 transition-colors"
      >
        {added ? "Agregado ✓" : "Agregar al carrito"}
      </button>
    </div>
  );
}
