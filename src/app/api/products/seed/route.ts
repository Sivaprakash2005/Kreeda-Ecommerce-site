import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { products as sampleProducts } from '@/data/products';

export const dynamic = 'force-dynamic';

export async function POST() {
  const db = await connectToDatabase();
  const collection = db.collection('products');

  await collection.deleteMany({});
  const insertResult = await collection.insertMany(sampleProducts);

  return NextResponse.json({ insertedCount: insertResult.insertedCount }, { status: 201 });
}
