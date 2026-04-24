import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';
import Category from '@/models/Category';
import { PRODUCTS, CATEGORIES } from '@/lib/seed-data';

export async function POST() {
  try {
    await connectDB();

    // Clear existing data
    await Product.deleteMany({});
    await Category.deleteMany({});

    // Seed categories
    await Category.insertMany(CATEGORIES);

    // Seed products
    await Product.insertMany(PRODUCTS);

    return NextResponse.json({
      success: true,
      message: `Seeded ${CATEGORIES.length} categorías y ${PRODUCTS.length} productos`,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Error al sembrar datos' }, { status: 500 });
  }
}
