// app/api/products/route.ts
import { NextResponse } from "next/server";

export type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
};

// In-memory "database" (server instance memory)
let products: Product[] = [
  { id: 1, name: "Mechanical Keyboard", price: 120, description: "RGB mechanical keyboard" },
  { id: 2, name: "Gaming Mouse", price: 60, description: "High-precision ergonomic mouse" },
];

export async function GET() {
  return NextResponse.json(products);
}

export async function POST(req: Request) {
  const body = await req.json();
  const newProduct: Product = { id: Date.now(), ...body };
  products.push(newProduct);
  return NextResponse.json(newProduct, { status: 201 });
}

export async function PUT(req: Request) {
  const body = await req.json();
  const index = products.findIndex((p) => p.id === body.id);
  if (index === -1) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }
  products[index] = body;
  return NextResponse.json(products[index]);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  products = products.filter((p) => p.id !== id);
  return NextResponse.json({ message: "Product deleted" });
}
