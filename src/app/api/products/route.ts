import { NextResponse } from 'next/server';
import { createProduct, getProducts } from '@/lib/db/product';

export const dynamic = 'force-dynamic';

export async function GET() {
  const products = await getProducts();
  return NextResponse.json(products, { status: 200 });
}

export async function POST(req: Request) {
  const body = await req.json();

  if (!body?.name || !body?.slug) {
    return NextResponse.json(
      { error: 'Missing required fields: name and slug' },
      { status: 400 }
    );
  }

  const product = await createProduct(body);
  return NextResponse.json(product, { status: 201 });
}
