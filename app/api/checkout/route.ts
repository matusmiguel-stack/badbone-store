import { NextRequest, NextResponse } from "next/server";
import { CartItem } from "@/lib/types";

export async function POST(req: NextRequest) {
  const { items }: { items: CartItem[] } = await req.json();

  const accessToken = process.env.MP_ACCESS_TOKEN;
  if (!accessToken) {
    return NextResponse.json({ error: "MP_ACCESS_TOKEN no configurado" }, { status: 500 });
  }

  const preference = {
    items: items.map((item) => ({
      title: `${item.producto.nombre} (${item.talla})`,
      quantity: item.cantidad,
      unit_price: item.producto.precio,
      currency_id: "ARS",
    })),
    back_urls: {
      success: `${process.env.NEXT_PUBLIC_URL}/carrito?pago=ok`,
      failure: `${process.env.NEXT_PUBLIC_URL}/carrito?pago=error`,
      pending: `${process.env.NEXT_PUBLIC_URL}/carrito?pago=pendiente`,
    },
    auto_return: "approved",
  };

  const res = await fetch("https://api.mercadopago.com/checkout/preferences", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(preference),
  });

  const data = await res.json();

  if (!res.ok) {
    return NextResponse.json({ error: data }, { status: 500 });
  }

  return NextResponse.json({ init_point: data.init_point });
}
