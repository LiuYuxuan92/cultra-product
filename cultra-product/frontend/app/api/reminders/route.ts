import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  
  if (!userId) {
    return NextResponse.json({ error: 'userId is required' }, { status: 400 });
  }
  
  const reminders = Array.from(db.reminders.values()).filter(r => r.userId === userId);
  
  return NextResponse.json({ reminders });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { userId, type, title, message, time, enabled } = body;
  
  if (!userId || !title || !time) {
    return NextResponse.json({ error: 'userId, title, and time are required' }, { status: 400 });
  }
  
  const id = `remind_${Date.now()}`;
  const reminder = { id, userId, type: type || 'meal', title, message, time, enabled: enabled ?? true };
  db.reminders.set(id, reminder);
  
  return NextResponse.json({ reminder });
}

export async function PATCH(request: Request) {
  const body = await request.json();
  const { id, enabled, time, title } = body;
  
  if (!id) {
    return NextResponse.json({ error: 'id is required' }, { status: 400 });
  }
  
  const reminder = db.reminders.get(id);
  if (!reminder) {
    return NextResponse.json({ error: 'Reminder not found' }, { status: 404 });
  }
  
  if (typeof enabled === 'boolean') reminder.enabled = enabled;
  if (time) reminder.time = time;
  if (title) reminder.title = title;
  db.reminders.set(id, reminder);
  
  return NextResponse.json({ reminder });
}
