'use client';

import { useProductState } from '@/components/product-state/product-state-provider';
import { StatusSelect } from '@/components/product-state/status-select';
import { ProductPageShell } from '@/components/product-page-shell';
import { SectionHeader } from '@/components/section-header';
import { MetricCards } from '@/components/ui/metric-cards';
import { QuickActionGrid } from '@/components/ui/quick-action-grid';
import { getPlanData } from '@/services/mock/plan';

export function PlanPage() {
  const planData = getPlanData();
  const { planStatuses, setPlanStatus, setPlanMeal } = useProductState();

  const presetMeals: Record<string, { title: string; desc: string; time: string }[]> = {
    '早餐模块': [
      { title: '早餐 · 南瓜小米粥', desc: '轻暖开胃，补足早间碳水', time: '08:00' },
      { title: '早餐 · 鸡蛋酸奶碗', desc: '高蛋白，低脂', time: '08:00' },
      { title: '早餐 · 燕麦蓝莓杯', desc: '快手复合碳水', time: '08:00' }
    ],
    '午餐模块': [
      { title: '午餐 · 宫保鸡丁配杂粮饭', desc: '优先蛋白与稳定饱腹感', time: '12:30' },
      { title: '午餐 · 香煎鸡胸沙拉', desc: '低脂高蛋白', time: '12:30' },
      { title: '午餐 · 牛肉藜麦碗', desc: '高质量蛋白碳水', time: '12:30' }
    ],
    '晚餐模块': [
      { title: '晚餐 · 低脂麻婆豆腐碗', desc: '保留川味，优化油盐', time: '19:10' },
      { title: '晚餐 · 番茄牛腩', desc: '暖胃家常', time: '19:10' },
      { title: '晚餐 · 蒜香鱼片', desc: '清淡高蛋白', time: '19:10' }
    ]
  };

  const cycleMeal = (blockTitle: string) => {
    const options = presetMeals[blockTitle] || [];
    if (options.length === 0) return;
    const current = planStatuses[blockTitle]?.meal;
    const currentIdx = current ? options.findIndex(o => o.title === current.title) : -1;
    const nextIdx = (currentIdx + 1) % options.length;
    setPlanMeal(blockTitle, options[nextIdx]);
  };

  return (
    <ProductPageShell
      activeNav="plan"
      dateLabel={planData.dateLabel}
      pillLabel="当前计划"
      eyebrow={planData.hero.eyebrow}
      title={planData.hero.title}
      description={planData.hero.description}
      note={planData.hero.note}
      actions={planData.heroActions}
      aside={
        <>
          <div className="plannerTop">
            <span>{planData.spotlight.label}</span>
            <strong>{planData.spotlight.value}</strong>
          </div>
          <p className="asideSubtitle">{planData.spotlight.subtitle}</p>
          {planData.spotlight.checkpoints.map((item) => (
            <div key={item.title} className="plannerMeal">
              <div>
                <b>{item.title}</b>
                <small>{item.desc}</small>
              </div>
              <strong className="mealTime">{item.time}</strong>
            </div>
          ))}
        </>
      }
    >
      <section className="sectionBlock">
        <SectionHeader title="今日指标" subtitle="先确认能量、蛋白和备餐成本" right="执行版" />
        <MetricCards items={planData.metrics} />
      </section>

      <section className="sectionBlock">
        <SectionHeader title="餐次模块" subtitle="按执行顺序拆分，而不是只看菜名" />
        <div className="stackGrid">
          {planData.mealBlocks.map((block) => {
            const current = planStatuses[block.title] ?? { status: block.status, accent: block.accent };
            const currentMeal = current.meal;
            return (
            <article key={block.title} className="simpleCard planCard" onClick={() => cycleMeal(block.title)} style={{cursor:'pointer'}}>
              <div className="listItem planCardHead">
                <div>
                  <b>{block.title}</b>
                  <span>{block.desc}</span>
                </div>
                <StatusSelect value={current} onChange={(next) => setPlanStatus(block.title, next)} />
              </div>
              {currentMeal && (
                <div style={{padding:'8px 0',marginTop:'8px',borderTop:'1px dashed var(--line)'}}>
                  <div style={{fontSize:'.85rem',color:'var(--primary)',fontWeight:600}}>已选：{currentMeal.title}</div>
                  <div style={{fontSize:'.75rem',color:'var(--muted)',marginTop:'2px'}}>{currentMeal.desc}</div>
                </div>
              )}
              <div className="detailList">
                {block.items.map((item) => (
                  <div key={item} className="detailRow">
                    <span className="detailDot" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </article>
          );})}
        </div>
      </section>

      <section className="sectionBlock">
        <SectionHeader title="调节方案" subtitle="临时变化也能保持整体结构" />
        <QuickActionGrid items={planData.adjustments} />
      </section>

      <section className="sectionBlock">
        <SectionHeader title="宏量分配" subtitle="帮助快速判断一天是否平衡" right="三大营养素" />
        <article className="simpleCard">
          <div className="macroTable">
            {planData.macroFlow.map((item) => (
              <div key={item.label} className="macroRow">
                <div>
                  <b>{item.label}</b>
                  <span>{item.target}</span>
                </div>
                <p>{item.plan}</p>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="sectionBlock">
        <SectionHeader title="执行重点" subtitle="给日计划一个更明确的落点" />
        <article className="featuredCard">
          <div className="featuredHead">
            <div>
              <span className="dishTag">{planData.focusCard.tag}</span>
              <h4>{planData.focusCard.title}</h4>
              <p>{planData.focusCard.desc}</p>
            </div>
            <div className="ratingBox">
              <span>{planData.focusCard.ratingLabel}</span>
              <strong>{planData.focusCard.rating}</strong>
            </div>
          </div>
          <div className="dishArt planArt" aria-hidden="true" />
          <div className="dishMetrics">
            {planData.focusCard.metrics.map((metric) => (
              <div key={metric.label}>
                <b>{metric.value}</b>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
          <div className="chipRow">
            {planData.focusCard.ingredients.map((ingredient) => (
              <span key={ingredient} className="chip">
                {ingredient}
              </span>
            ))}
          </div>
        </article>
      </section>
    </ProductPageShell>
  );
}
