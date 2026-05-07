import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { getTicker, setTicker } from '@/lib/db-redis';

export async function GET() {
  const text = await getTicker();
  return NextResponse.json({ text });
}

export async function PUT(req: NextRequest) {
  if (!isAuthenticated(req))
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  const body = await req.json();
  if (typeof body.text !== 'string' || !body.text.trim())
    return NextResponse.json({ error: 'Texto inválido' }, { status: 400 });
  await setTicker(body.text.trim());
  return NextResponse.json({ ok: true });
}
