import { NextResponse } from 'next/server';
import { db_ops } from '@/lib/db-persist';

export async function POST(request: Request) {
  const body = await request.json();
  const { email, nickname } = body;
  
  if (!email) {
    return NextResponse.json({ error: 'Email is required' }, { status: 400 });
  }
  
  // Check if user exists
  let user = db_ops.getUser(email);
  
  if (!user) {
    // Create new user
    user = db_ops.createUser(email, nickname || email.split('@')[0]);
  }
  
  return NextResponse.json({
    user: {
      id: user.id,
      email: user.email,
      nickname: user.nickname
    }
  });
}
