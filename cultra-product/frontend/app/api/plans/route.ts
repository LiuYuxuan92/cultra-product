import { NextResponse } from 'next/server';
import { db_ops } from '@/lib/db-persist';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  const date = searchParams.get('date');
  
  if (!userId || !date) {
    return NextResponse.json({ error: 'userId and date are required' }, { status: 400 });
  }
  
  let plan = db_ops.getPlan(userId, date);
  
  if (!plan) {
    // Create default plan
    plan = db_ops.createOrUpdatePlan(userId, date, [
      { id: 'm1', type: 'breakfast', status: 'planned' },
      { id: 'm2', type: 'lunch', status: 'planned' },
      { id: 'm3', type: 'dinner', status: 'planned' }
    ]);
  }
  
  return NextResponse.json({ plan });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { userId, date, meals } = body;
  
  if (!userId || !date) {
    return NextResponse.json({ error: 'userId and date are required' }, { status: 400 });
  }
  
  const plan = db_ops.createOrUpdatePlan(userId, date, meals || []);
  
  return NextResponse.json({ plan });
}
