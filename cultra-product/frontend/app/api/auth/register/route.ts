import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: Request) {
  const body = await request.json();
  const { email, nickname } = body;
  
  if (!email) {
    return NextResponse.json({ error: 'Email is required' }, { status: 400 });
  }
  
  // Check if user exists
  let user = Array.from(db.users.values()).find(u => u.email === email);
  
  if (!user) {
    // Create new user
    const id = `u_${Date.now()}`;
    user = {
      id,
      email,
      nickname: nickname || email.split('@')[0],
      calorieTarget: 1800,
      proteinTarget: 100,
      waterTargetMl: 2000,
      tastePreferences: [],
      dietaryRestrictions: [],
      dislikedIngredients: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    db.users.set(id, user);
  }
  
  // Create session token (simple)
  const token = `token_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  db.sessions.set(token, user.id);
  
  return NextResponse.json({
    user: {
      id: user.id,
      email: user.email,
      nickname: user.nickname,
      calorieTarget: user.calorieTarget,
      proteinTarget: user.proteinTarget
    },
    token
  });
}
