"use client";

import { useCart } from "@/lib/cart-context";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useState } from "react";

export default function CarritoPage() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart();
  const [loading, setLoading] = useState(false);

  async function handleCheckout() {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (data.init_point) {
        window.location.href = data.init_point;
      } else {
        alert("Error al procesar el pago. Intentá de nuevo.");
      }
    } catch {
      alert("Error al conectar con el servidor.");
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="pt-16 min-h-screen flex flex-col items-center justify-center text-center px-4">
        <p className="text-white/30 text-sm tracking-widest uppercase mb-6">Tu carrito está vacío</p>
        <Link
          href="/productos"
          className="border border-white px-8 py-3 text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-all"
        >
          Ver productos
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold tracking-tighter uppercase mb-12">Carrito</h1>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Items */}
          <div className="flex-1 flex flex-col gap-6">
            {items.map((item) => (
              <div
                key={`${item.producto.id}-${item.talla}`}
                className="flex gap-4 border-b border-white/10 pb-6"
              >
                <div className="w-20 h-20 bg-[#141414] border border-white/10 flex-shrink-0">
                  <Image
                    src={item.producto.imagenes[0]}
                    alt={item.producto.nombre}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-sm font-medium">{item.producto.nombre}</h3>
                    <button
                      onClick={() => removeItem(item.producto.id, item.talla)}
                      className="text-white/30 hover:text-white transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  <p className="text-xs text-white/40 mb-3">Talla: {item.talla}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 border border-white/20">
                      <button
                        onClick={() => updateQuantity(item.producto.id, item.talla, item.cantidad - 1)}
                        className="px-3 py-2 text-white/50 hover:text-white transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-sm w-4 text-center">{item.cantidad}</span>
                      <button
                        onClick={() => updateQuantity(item.producto.id, item.talla, item.cantidad + 1)}
                        className="px-3 py-2 text-white/50 hover:text-white transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <p className="text-sm">
                      ${(item.producto.precio * item.cantidad).toLocaleString("es-AR")}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Resumen */}
          <div className="lg:w-72">
            <div className="border border-white/10 p-6">
              <h2 className="text-xs tracking-widest uppercase text-white/40 mb-6">Resumen</h2>
              <div className="flex justify-between items-center mb-6 border-t border-white/10 pt-6">
                <span className="text-sm">Total</span>
                <span className="text-xl font-medium">${total.toLocaleString("es-AR")}</span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={loading}
                className="w-full py-4 bg-white text-black text-sm tracking-[0.2em] uppercase font-medium hover:bg-white/90 transition-colors disabled:opacity-50"
              >
                {loading ? "Procesando..." : "Pagar con MercadoPago"}
              </button>
              <button
                onClick={clearCart}
                className="w-full py-2 mt-3 text-xs text-white/30 hover:text-white/60 tracking-widest uppercase transition-colors"
              >
                Vaciar carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
