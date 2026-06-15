import { NextResponse } from 'next/server';

export let products = [
  { id: '1', name: 'TV', price: 19.99 },
  { id: '2', name: 'LED Light', price: 24.99 },
];

export async function GET() {
  return NextResponse.json(products);
}

export async function POST(req) {
  try {
    const body = await req.json();
    if (!body.name || !body.price) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }
    const newItem = {
      id: Date.now().toString(),
      name: body.name,
      price: Number(body.price),
    };
    products.push(newItem);
    return NextResponse.json(newItem, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}