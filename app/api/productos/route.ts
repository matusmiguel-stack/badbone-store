import { NextRequest, NextResponse } from "next/server";
import { readFileSync, writeFileSync } from "fs";
import path from "path";
import { Producto } from "@/lib/types";

const PRODUCTOS_PATH = path.join(process.cwd(), "data/productos.json");

function leerProductos(): Producto[] {
  return JSON.parse(readFileSync(PRODUCTOS_PATH, "utf-8"));
}

function guardarProductos(productos: Producto[]) {
  writeFileSync(PRODUCTOS_PATH, JSON.stringify(productos, null, 2));
}

function verificarAdmin(req: NextRequest) {
  const auth = req.headers.get("x-admin-key");
  return auth === process.env.ADMIN_KEY;
}

export async function GET() {
  return NextResponse.json(leerProductos());
}

export async function POST(req: NextRequest) {
  if (!verificarAdmin(req)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const body = await req.json();
  const productos = leerProductos();

  const nuevo: Producto = {
    id: Date.now().toString(),
    slug: body.nombre.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
    nombre: body.nombre,
    descripcion: body.descripcion,
    precio: Number(body.precio),
    categoria: body.categoria,
    stock: Number(body.stock),
    imagenes: body.imagenes || ["/placeholder-product.jpg"],
    tallas: body.tallas || ["Único"],
    destacado: body.destacado || false,
  };

  productos.push(nuevo);
  guardarProductos(productos);

  return NextResponse.json(nuevo, { status: 201 });
}

export async function PUT(req: NextRequest) {
  if (!verificarAdmin(req)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const body = await req.json();
  const productos = leerProductos();
  const idx = productos.findIndex((p) => p.id === body.id);

  if (idx === -1) {
    return NextResponse.json({ error: "Producto no encontrado" }, { status: 404 });
  }

  productos[idx] = { ...productos[idx], ...body };
  guardarProductos(productos);

  return NextResponse.json(productos[idx]);
}

export async function DELETE(req: NextRequest) {
  if (!verificarAdmin(req)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const productos = leerProductos();
  const filtrados = productos.filter((p) => p.id !== id);

  if (filtrados.length === productos.length) {
    return NextResponse.json({ error: "Producto no encontrado" }, { status: 404 });
  }

  guardarProductos(filtrados);
  return NextResponse.json({ ok: true });
}
