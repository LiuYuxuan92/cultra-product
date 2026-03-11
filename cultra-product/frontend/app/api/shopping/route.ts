import { NextResponse } from 'next/server';
import { db_ops } from '@/lib/db-persist';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  
  if (!userId) {
    return NextResponse.json({ error: 'userId is required' }, { status: 400 });
  }
  
  const items = db_ops.getShoppingItems(userId);
  
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { userId, name, amount, unit, category } = body;
  
  if (!userId || !name) {
    return NextResponse.json({ error: 'userId and name are required' }, { status: 400 });
  }
  
  const item = db_ops.addShoppingItem(userId, { name, amount, unit, category });
  
  return NextResponse.json({ item });
}

export async function PATCH(request: Request) {
  const body = await request.json();
  const { id, checked } = body;
  
  if (!id) {
    return NextResponse.json({ error: 'id is required' }, { status: 400 });
  }
  
  const item = db_ops.toggleShoppingItem(id, checked);
  
  if (!item) {
    return NextResponse.json({ error: 'Item not found' }, { status: 404 });
  }
  
  return NextResponse.json({ item });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  
  if (!id) {
    return NextResponse.json({ error: 'id is required' }, { status: 400 });
  }
  
  db_ops.deleteShoppingItem(id);
  
  return NextResponse.json({ success: true });
}
