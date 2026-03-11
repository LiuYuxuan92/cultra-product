import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  
  if (!userId) {
    return NextResponse.json({ error: 'userId is required' }, { status: 400 });
  }
  
  const items = Array.from(db.shoppingItems.values()).filter(i => i.userId === userId);
  
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { userId, name, amount, unit, category } = body;
  
  if (!userId || !name) {
    return NextResponse.json({ error: 'userId and name are required' }, { status: 400 });
  }
  
  const id = `shop_${Date.now()}`;
  const item = { id, userId, name, amount, unit, checked: false, category };
  db.shoppingItems.set(id, item);
  
  return NextResponse.json({ item });
}

export async function PATCH(request: Request) {
  const body = await request.json();
  const { id, checked } = body;
  
  if (!id) {
    return NextResponse.json({ error: 'id is required' }, { status: 400 });
  }
  
  const item = db.shoppingItems.get(id);
  if (!item) {
    return NextResponse.json({ error: 'Item not found' }, { status: 404 });
  }
  
  if (typeof checked === 'boolean') {
    item.checked = checked;
    db.shoppingItems.set(id, item);
  }
  
  return NextResponse.json({ item });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  
  if (!id) {
    return NextResponse.json({ error: 'id is required' }, { status: 400 });
  }
  
  db.shoppingItems.delete(id);
  
  return NextResponse.json({ success: true });
}
