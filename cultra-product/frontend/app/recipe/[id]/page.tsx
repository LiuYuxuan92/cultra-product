'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/components/auth/auth-provider';
import { ProductPageShell } from '@/components/product-page-shell';
import { SectionHeader } from '@/components/section-header';
import { recipeLibrary } from '@/services/mock/dashboard';

type RecipeDetail = {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  tags: string[];
  prepMinutes: number;
  calories?: number;
  proteinGrams?: number;
  carbsGrams?: number;
  fatGrams?: number;
  ingredients: { name: string; amount?: number; unit?: string }[];
  steps: { index: number; text: string }[];
};

export default function RecipeDetailPage({ params }: { params: { id: string } }) {
  const [recipe, setRecipe] = useState<RecipeDetail | null>(null);
  
  useEffect(() => {
    // Find recipe from library
    const all = [
      ...recipeLibrary.breakfast,
      ...recipeLibrary.lunch,
      ...recipeLibrary.dinner
    ];
    const found = all[parseInt(params.id) - 1];
    if (found) {
      setRecipe({
        id: params.id,
        title: found.title,
        description: found.desc,
        tags: [],
        prepMinutes: 15,
        calories: found.calories,
        proteinGrams: found.protein,
        carbsGrams: found.carbs,
        fatGrams: found.fat,
        ingredients: [],
        steps: []
      });
    }
  }, [params.id]);

  if (!recipe) {
    return (
      <ProductPageShell
        activeNav="discover"
        dateLabel=""
        pillLabel="菜谱"
        eyebrow="加载中"
        title={['菜谱详情']}
        description="..."
        note=""
        actions={[]}
        aside={<></>}
      >
        <div style={{ padding: '40px', textAlign: 'center', color: '#74695f' }}>
          加载中...
        </div>
      </ProductPageShell>
    );
  }

  return (
    <ProductPageShell
      activeNav="discover"
      dateLabel=""
      pillLabel="菜谱详情"
      eyebrow={recipe.tags[0] || '精选'}
      title={[recipe.title]}
      description={recipe.description}
      note=""
      actions={[]}
      aside={<></>}
    >
      <section className="sectionBlock">
        <SectionHeader title="营养信息" subtitle="每份含量" />
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(4, 1fr)', 
          gap: '12px',
          marginBottom: '16px'
        }}>
          {[
            { label: '热量', value: recipe.calories + ' kcal', color: '#bb4d22' },
            { label: '蛋白', value: recipe.proteinGrams + 'g', color: '#35a56e' },
            { label: '碳水', value: recipe.carbsGrams + 'g', color: '#f2bc59' },
            { label: '脂肪', value: recipe.fatGrams + 'g', color: '#d48e2c' },
          ].map(item => (
            <div key={item.label} style={{
              padding: '16px',
              background: 'white',
              borderRadius: '12px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: item.color }}>
                {item.value}
              </div>
              <div style={{ fontSize: '.75rem', color: '#74695f', marginTop: '4px' }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sectionBlock">
        <SectionHeader title="备餐时间" subtitle="准备 + 烹饪" />
        <div style={{ 
          padding: '16px', 
          background: 'white', 
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <span style={{ fontSize: '1.5rem' }}>⏱️</span>
          <div>
            <div style={{ fontWeight: 600 }}>约 {recipe.prepMinutes} 分钟</div>
            <div style={{ fontSize: '.8rem', color: '#74695f' }}>包括准备和烹饪时间</div>
          </div>
        </div>
      </section>

      <section className="sectionBlock">
        <SectionHeader title="做法步骤" subtitle="按顺序操作" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {recipe.steps.length > 0 ? (
            recipe.steps.map((step, idx) => (
              <div key={idx} style={{
                padding: '16px',
                background: 'white',
                borderRadius: '12px',
                display: 'flex',
                gap: '12px'
              }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: '#bb4d22',
                  color: 'white',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 600,
                  fontSize: '.85rem',
                  flexShrink: 0
                }}>
                  {step.index}
                </div>
                <div style={{ color: '#1f1a17', lineHeight: 1.5 }}>
                  {step.text}
                </div>
              </div>
            ))
          ) : (
            [1, 2, 3].map(n => (
              <div key={n} style={{
                padding: '16px',
                background: 'white',
                borderRadius: '12px',
                display: 'flex',
                gap: '12px'
              }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: '#bb4d22',
                  color: 'white',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 600,
                  fontSize: '.85rem',
                  flexShrink: 0
                }}>
                  {n}
                </div>
                <div style={{ color: '#1f1a17', lineHeight: 1.5 }}>
                  示例步骤 {n}：按个人口味调整
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="sectionBlock">
        <button style={{
          width: '100%',
          padding: '14px',
          borderRadius: '14px',
          border: 'none',
          background: 'linear-gradient(135deg, #bb4d22, #ff9648)',
          color: 'white',
          fontSize: '1rem',
          fontWeight: 600,
          cursor: 'pointer'
        }}>
          加入今日菜单
        </button>
      </section>
    </ProductPageShell>
  );
}
