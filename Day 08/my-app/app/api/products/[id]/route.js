import { NextResponse } from 'next/server';
import { products } from '../route'; 

export async function PUT(req, { params }) {
  try {
    const { id } = await params; 
    const body = await req.json();
    
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }

    products[index] = {
      ...products[index],
      name: body.name ?? products[index].name,
      price: body.price ? Number(body.price) : products[index].price,
    };

    return NextResponse.json(products[index]);
  } catch (err) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function DELETE(req, { params }) {
  const { id } = await params;
  
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    return NextResponse.json({ error: 'Item not found' }, { status: 404 });
  }

  products.splice(index, 1);
  return NextResponse.json({ success: true });
}