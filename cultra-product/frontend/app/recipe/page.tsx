'use client';

import { useProductState } from '@/components/product-state/product-state-provider';
import { ProductPageShell } from '@/components/product-page-shell';
import { SectionHeader } from '@/components/section-header';
import { recipeLibrary, recipeTags } from '@/services/mock/dashboard';

export default function RecipePage() {
  const { addFeaturedDishToPlan } = useProductState();

  const allRecipes = [
    ...recipeLibrary.breakfast.map(r => ({ ...r, type: '早餐' })),
    ...recipeLibrary.lunch.map(r => ({ ...r, type: '午餐' })),
    ...recipeLibrary.dinner.map(r => ({ ...r, type: '晚餐' }))
  ];

  return (
    <ProductPageShell
      activeNav="discover"
      dateLabel="星期三 · 3月11日"
      pillLabel="菜谱库"
      eyebrow="发现美味"
      title={['菜谱推荐']}
      description="从早餐到晚餐，这里有你需要的所有菜品灵感。"
      note="点击任意菜品可查看详情并加入今日计划"
      actions={[]}
      aside={<></>}
    >
      <section className="sectionBlock">
        <SectionHeader title="按类型浏览" subtitle="选择你的下一餐" />
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
          {['早餐', '午餐', '晚餐'].map(type => (
            <button key={type} className="btnSecondary" style={{ padding: '8px 14px', fontSize: '.85rem' }}>
              {type}
            </button>
          ))}
        </div>
      </section>

      {['早餐', '午餐', '晚餐'].map(mealType => (
        <section key={mealType} className="sectionBlock">
          <SectionHeader title={`${mealType}推荐`} subtitle={`${mealType === '早餐' ? '元气满满' : mealType === '午餐' ? '补充能量' : '轻盈收尾'}`} />
          <div style={{ display: 'grid', gap: '10px' }}>
            {allRecipes.filter(r => r.type === mealType).map((recipe, idx) => (
              <article key={idx} className="simpleCard" style={{ cursor: 'pointer' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '.95rem' }}>{recipe.title}</div>
                    <div style={{ fontSize: '.8rem', color: 'var(--muted)', marginTop: '4px' }}>{recipe.desc}</div>
                    <div style={{ display: 'flex', gap: '12px', marginTop: '8px', fontSize: '.75rem', color: 'var(--primary)' }}>
                      <span>{recipe.calories} kcal</span>
                      <span>蛋白 {recipe.protein}g</span>
                      <span>碳水 {recipe.carbs}g</span>
                      <span>脂肪 {recipe.fat}g</span>
                    </div>
                  </div>
                  <button 
                    className="btnPrimary" 
                    style={{ padding: '6px 12px', fontSize: '.75rem' }}
                    onClick={() => addFeaturedDishToPlan()}
                  >
                    加入
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      <section className="sectionBlock">
        <SectionHeader title="热门标签" subtitle="快速筛选" />
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {recipeTags.map(tag => (
            <span key={tag} className="chip" style={{ cursor: 'pointer' }}>{tag}</span>
          ))}
        </div>
      </section>
    </ProductPageShell>
  );
}
