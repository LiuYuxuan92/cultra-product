import { NextResponse } from 'next/server';
import { db_ops } from '@/lib/db-persist';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  
  if (!userId) {
    return NextResponse.json({ error: 'userId is required' }, { status: 400 });
  }
  
  const reminders = db_ops.getReminders(userId);
  
  return NextResponse.json({ reminders });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { userId, type, title, message, time, enabled } = body;
  
  if (!userId || !title || !time) {
    return NextResponse.json({ error: 'userId, title, and time are required' }, { status: 400 });
  }
  
  const reminder = db_ops.addReminder(userId, { type: type || 'meal', title, message, time, enabled: enabled ?? true });
  
  return NextResponse.json({ reminder });
}

export async function PATCH(request: Request) {
  const body = await request.json();
  const { id, enabled, time, title } = body;
  
  if (!id) {
    return NextResponse.json({ error: 'id is required' }, { status: 400 });
  }
  
  const updates: any = {};
  if (typeof enabled === 'boolean') updates.enabled = enabled;
  if (time) updates.time = time;
  if (title) updates.title = title;
  
  const reminder = db_ops.updateReminder(id, updates);
  
  if (!reminder) {
    return NextResponse.json({ error: 'Reminder not found' }, { status: 404 });
  }
  
  return NextResponse.json({ reminder });
}
