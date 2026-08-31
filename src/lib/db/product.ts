import { Product } from '@/types';
import { connectToDatabase } from '@/lib/mongodb';

const COLLECTION = 'products';

export async function getProducts(): Promise<Product[]> {
  const db = await connectToDatabase();
  return db.collection<Product>(COLLECTION).find().sort({ createdAt: -1 }).toArray();
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const db = await connectToDatabase();
  return db.collection<Product>(COLLECTION).findOne({ slug });
}

export async function createProduct(data: Partial<Product>): Promise<Product> {
  const db = await connectToDatabase();
  const now = new Date().toISOString();

  const product: Product = {
    id: data.id ?? new Date().valueOf().toString(),
    name: data.name ?? '',
    slug: data.slug ?? '',
    description: data.description ?? '',
    shortDescription: data.shortDescription ?? '',
    price: data.price ?? 0,
    originalPrice: data.originalPrice ?? 0,
    discount: data.discount ?? 0,
    category: data.category ?? '',
    subcategory: data.subcategory ?? '',
    brand: data.brand ?? '',
    images: data.images ?? [],
    rating: data.rating ?? 0,
    reviewCount: data.reviewCount ?? 0,
    stock: data.stock ?? 0,
    tags: data.tags ?? [],
    features: data.features ?? [],
    isFeatured: data.isFeatured ?? false,
    isNew: data.isNew ?? false,
    isBestSeller: data.isBestSeller ?? false,
    createdAt: data.createdAt ?? now,
  };

  await db.collection<Product>(COLLECTION).insertOne(product);
  return product;
}
