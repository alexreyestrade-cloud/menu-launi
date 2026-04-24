import { NextResponse } from 'next/server';
import { writeDB } from '@/lib/db-json';
import { PRODUCTS, CATEGORIES } from '@/lib/seed-data';

export async function POST() {
  writeDB({
    categories: CATEGORIES.map((c) => ({ ...c })),
    products: PRODUCTS.map((p, i) => ({ ...p, _id: `local-${i + 1}` })),
  });
  return NextResponse.json({
    success: true,
    message: `Restaurado: ${CATEGORIES.length} categorías y ${PRODUCTS.length} productos`,
  });
}
