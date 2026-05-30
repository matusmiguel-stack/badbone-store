"use client";

import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useState } from "react";

export default function Navbar() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0a0a0a]/90 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="text-xl font-bold tracking-widest uppercase">
          Bad Bone Co.
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm tracking-wider text-white/70">
          <Link href="/productos" className="hover:text-white transition-colors">
            Productos
          </Link>
          <Link href="/productos?categoria=collares" className="hover:text-white transition-colors">
            Collares
          </Link>
          <Link href="/productos?categoria=pecheras" className="hover:text-white transition-colors">
            Pecheras
          </Link>
          <Link href="/productos?categoria=correas" className="hover:text-white transition-colors">
            Correas
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/carrito" className="relative">
            <ShoppingBag size={22} className="text-white/80 hover:text-white transition-colors" />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-white text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
          <button
            className="md:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#0a0a0a] px-4 py-6 flex flex-col gap-4 text-sm tracking-wider">
          <Link href="/productos" onClick={() => setOpen(false)} className="text-white/70 hover:text-white">Productos</Link>
          <Link href="/productos?categoria=collares" onClick={() => setOpen(false)} className="text-white/70 hover:text-white">Collares</Link>
          <Link href="/productos?categoria=pecheras" onClick={() => setOpen(false)} className="text-white/70 hover:text-white">Pecheras</Link>
          <Link href="/productos?categoria=correas" onClick={() => setOpen(false)} className="text-white/70 hover:text-white">Correas</Link>
        </div>
      )}
    </nav>
  );
}
