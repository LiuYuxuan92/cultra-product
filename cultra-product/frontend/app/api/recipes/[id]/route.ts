import { NextResponse } from 'next/server';
import { db_ops } from '@/lib/db-persist';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const recipe = db_ops.getRecipeById(params.id);
  
  if (!recipe) {
    return NextResponse.json({ error: 'Recipe not found' }, { status: 404 });
  }
  
  return NextResponse.json({ recipe });
}
