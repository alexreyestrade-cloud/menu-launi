import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { getProducts, createProduct } from '@/lib/db-redis';

// GET — menú público (sin autenticación)
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category') ?? undefined;
  const available = searchParams.get('available') === 'true';
  const products = await getProducts({ category, available });
  return NextResponse.json(products);
}

// POST — crear producto (solo admin)
export async function POST(req: NextRequest) {
  if (!isAuthenticated(req))
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  const body = await req.json();
  const product = await createProduct(body);
  return NextResponse.json(product, { status: 201 });
}
