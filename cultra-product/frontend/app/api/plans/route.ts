import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  const date = searchParams.get('date');
  
  if (!userId || !date) {
    return NextResponse.json({ error: 'userId and date are required' }, { status: 400 });
  }
  
  const key = `${userId}_${date}`;
  let plan = db.dailyPlans.get(key);
  
  if (!plan) {
    // Create default plan
    const id = `plan_${Date.now()}`;
    plan = {
      id,
      userId,
      date,
      status: 'draft',
      meals: [
        { id: 'm1', type: 'breakfast', status: 'planned' },
        { id: 'm2', type: 'lunch', status: 'planned' },
        { id: 'm3', type: 'dinner', status: 'planned' }
      ]
    };
    db.dailyPlans.set(key, plan);
  }
  
  return NextResponse.json({ plan });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { userId, date, meals } = body;
  
  if (!userId || !date) {
    return NextResponse.json({ error: 'userId and date are required' }, { status: 400 });
  }
  
  const key = `${userId}_${date}`;
  const id = `plan_${Date.now()}`;
  const plan = { 
    id, 
    userId, 
    date, 
    status: 'draft' as const, 
    meals: meals || [] 
  };
  db.dailyPlans.set(key, plan);
  
  return NextResponse.json({ plan });
}
