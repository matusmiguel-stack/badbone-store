"use client";

import { useState, useEffect } from "react";
import { Producto } from "@/lib/types";
import { Pencil, Trash2, Plus, X, Star } from "lucide-react";

const CATEGORIAS = ["collares", "pecheras", "correas", "accesorios"];
const TALLAS = ["XS", "S", "M", "L", "XL", "Único"];

const FORM_VACIO = {
  nombre: "",
  descripcion: "",
  precio: "",
  categoria: "collares",
  stock: "",
  tallas: ["Único"] as string[],
  destacado: false,
};

export default function AdminPage() {
  const [adminKey, setAdminKey] = useState("");
  const [autenticado, setAutenticado] = useState(false);
  const [productos, setProductos] = useState<Producto[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editando, setEditando] = useState<Producto | null>(null);
  const [form, setForm] = useState(FORM_VACIO);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function cargarProductos(key: string) {
    const res = await fetch("/api/productos", {
      headers: { "x-admin-key": key },
    });
    const data = await res.json();
    setProductos(data);
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/productos", {
      headers: { "x-admin-key": adminKey },
    });
    if (res.ok) {
      setAutenticado(true);
      setProductos(await res.json());
    } else {
      setError("Clave incorrecta");
    }
  }

  function abrirCrear() {
    setEditando(null);
    setForm(FORM_VACIO);
    setShowForm(true);
  }

  function abrirEditar(p: Producto) {
    setEditando(p);
    setForm({
      nombre: p.nombre,
      descripcion: p.descripcion,
      precio: p.precio.toString(),
      categoria: p.categoria,
      stock: p.stock.toString(),
      tallas: p.tallas,
      destacado: p.destacado,
    });
    setShowForm(true);
  }

  async function handleGuardar(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const body = editando
        ? { ...editando, ...form, precio: Number(form.precio), stock: Number(form.stock) }
        : form;

      const res = await fetch("/api/productos", {
        method: editando ? "PUT" : "POST",
        headers: { "Content-Type": "application/json", "x-admin-key": adminKey },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        await cargarProductos(adminKey);
        setShowForm(false);
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleEliminar(id: string) {
    if (!confirm("¿Eliminar este producto?")) return;
    await fetch(`/api/productos?id=${id}`, {
      method: "DELETE",
      headers: { "x-admin-key": adminKey },
    });
    await cargarProductos(adminKey);
  }

  function toggleTalla(t: string) {
    setForm((prev) => ({
      ...prev,
      tallas: prev.tallas.includes(t)
        ? prev.tallas.filter((x) => x !== t)
        : [...prev.tallas, t],
    }));
  }

  if (!autenticado) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center px-4">
        <form onSubmit={handleLogin} className="w-full max-w-sm">
          <h1 className="text-2xl font-bold tracking-tighter uppercase mb-8">Admin</h1>
          <input
            type="password"
            placeholder="Clave de administrador"
            value={adminKey}
            onChange={(e) => setAdminKey(e.target.value)}
            className="w-full bg-transparent border border-white/20 px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white mb-4"
          />
          {error && <p className="text-red-400 text-xs mb-4">{error}</p>}
          <button
            type="submit"
            className="w-full py-3 bg-white text-black text-sm tracking-widest uppercase font-medium hover:bg-white/90 transition-colors"
          >
            Entrar
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-4xl font-bold tracking-tighter uppercase">Productos</h1>
          <button
            onClick={abrirCrear}
            className="flex items-center gap-2 border border-white px-5 py-3 text-xs tracking-widest uppercase hover:bg-white hover:text-black transition-all"
          >
            <Plus size={14} /> Nuevo
          </button>
        </div>

        {/* Tabla */}
        <div className="border border-white/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left px-4 py-3 text-xs tracking-widest uppercase text-white/40 font-normal">Nombre</th>
                <th className="text-left px-4 py-3 text-xs tracking-widest uppercase text-white/40 font-normal hidden md:table-cell">Categoría</th>
                <th className="text-left px-4 py-3 text-xs tracking-widest uppercase text-white/40 font-normal">Precio</th>
                <th className="text-left px-4 py-3 text-xs tracking-widest uppercase text-white/40 font-normal hidden md:table-cell">Stock</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {productos.map((p) => (
                <tr key={p.id} className="border-b border-white/10 hover:bg-white/5">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {p.destacado && <Star size={12} className="text-white/40" fill="currentColor" />}
                      {p.nombre}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-white/50 hidden md:table-cell">{p.categoria}</td>
                  <td className="px-4 py-3">${p.precio.toLocaleString("es-AR")}</td>
                  <td className="px-4 py-3 text-white/50 hidden md:table-cell">{p.stock}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3 justify-end">
                      <button onClick={() => abrirEditar(p)} className="text-white/40 hover:text-white transition-colors">
                        <Pencil size={14} />
                      </button>
                      <button onClick={() => handleEliminar(p.id)} className="text-white/40 hover:text-red-400 transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal formulario */}
        {showForm && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-[#111] border border-white/10 w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <h2 className="text-sm tracking-widest uppercase">
                  {editando ? "Editar producto" : "Nuevo producto"}
                </h2>
                <button onClick={() => setShowForm(false)} className="text-white/40 hover:text-white">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleGuardar} className="p-6 flex flex-col gap-4">
                <input
                  required
                  placeholder="Nombre"
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  className="bg-transparent border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-white placeholder-white/30"
                />
                <textarea
                  placeholder="Descripción"
                  value={form.descripcion}
                  onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
                  rows={3}
                  className="bg-transparent border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-white placeholder-white/30 resize-none"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    required
                    type="number"
                    placeholder="Precio (ARS)"
                    value={form.precio}
                    onChange={(e) => setForm({ ...form, precio: e.target.value })}
                    className="bg-transparent border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-white placeholder-white/30"
                  />
                  <input
                    required
                    type="number"
                    placeholder="Stock"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    className="bg-transparent border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-white placeholder-white/30"
                  />
                </div>

                <select
                  value={form.categoria}
                  onChange={(e) => setForm({ ...form, categoria: e.target.value })}
                  className="bg-[#111] border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-white text-white"
                >
                  {CATEGORIAS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>

                <div>
                  <p className="text-xs tracking-widest uppercase text-white/40 mb-3">Tallas</p>
                  <div className="flex gap-2 flex-wrap">
                    {TALLAS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => toggleTalla(t)}
                        className={`px-3 py-2 text-xs border transition-colors ${
                          form.tallas.includes(t)
                            ? "border-white bg-white text-black"
                            : "border-white/20 text-white/50"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.destacado}
                    onChange={(e) => setForm({ ...form, destacado: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-white/60">Marcar como destacado</span>
                </label>

                <button
                  type="submit"
                  disabled={loading}
                  className="py-4 bg-white text-black text-sm tracking-widest uppercase font-medium hover:bg-white/90 transition-colors disabled:opacity-50 mt-2"
                >
                  {loading ? "Guardando..." : "Guardar"}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
