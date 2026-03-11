import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mealType = searchParams.get('mealType');
  
  let recipes = Array.from(db.recipes.values());
  
  if (mealType) {
    recipes = recipes.filter(r => r.mealTypes.includes(mealType));
  }
  
  return NextResponse.json({ recipes });
}
