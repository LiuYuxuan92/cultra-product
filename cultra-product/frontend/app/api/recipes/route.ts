import { NextResponse } from 'next/server';
import { db_ops } from '@/lib/db-persist';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mealType = searchParams.get('mealType');
  
  let recipes;
  if (mealType) {
    recipes = db_ops.getRecipesByMealType(mealType);
  } else {
    recipes = db_ops.getAllRecipes();
  }
  
  return NextResponse.json({ recipes });
}
