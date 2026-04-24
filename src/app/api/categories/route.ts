import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { getCategories, createCategory, deleteCategoryById } from '@/lib/db-redis';

export async function GET() {
  return NextResponse.json(await getCategories());
}

export async function POST(req: NextRequest) {
  if (!isAuthenticated(req))
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  const body = await req.json();
  const category = await createCategory(body);
  return NextResponse.json(category, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  if (!isAuthenticated(req))
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  const { id } = await req.json();
  await deleteCategoryById(id);
  return NextResponse.json({ success: true });
}
