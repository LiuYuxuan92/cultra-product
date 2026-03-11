'use client';

import { useProductState } from '@/components/product-state/product-state-provider';
import { StatusSelect } from '@/components/product-state/status-select';
import { ProductPageShell } from '@/components/product-page-shell';
import { SectionHeader } from '@/components/section-header';
import { MetricCards } from '@/components/ui/metric-cards';
import { QuickActionGrid } from '@/components/ui/quick-action-grid';
import { getWeeklyData } from '@/services/mock/weekly';

export function WeeklyPage() {
  const weeklyData = getWeeklyData();
  const { weeklyStatuses, setWeeklyStatus, setWeeklyMeal } = useProductState();

  const presetMeals: Record<string, { title: string; desc: string; time: string }[]> = {
    '周一': [
      { title: '鸡蛋牛油果吐司', desc: '快手早餐', time: '08:00' },
      { title: '照烧鸡腿饭', desc: '工作日正餐', time: '12:30' },
      { title: '虾仁蔬菜意面', desc: '轻盈晚餐', time: '19:00' }
    ],
    '周二': [
      { title: '酸奶燕麦杯', desc: '快手早餐', time: '08:00' },
      { title: '牛肉藜麦碗', desc: '高蛋白午', time: '12:30' },
      { title: '番茄豆腐锅', desc: '家常晚餐', time: '19:00' }
    ],
    '周三': [
      { title: '南瓜小米粥', desc: '暖胃早餐', time: '08:00' },
      { title: '烤鸡胸沙拉', desc: '轻食午', time: '12:30' },
      { title: '菌菇鱼片汤', desc: '清淡晚餐', time: '19:00' }
    ]
  };

  const cycleMeal = (day: string, mealIdx: number) => {
    const options = presetMeals[day] || [];
    if (options.length === 0) return;
    const current = options[mealIdx % options.length];
    setWeeklyMeal(day, current);
  };

  return (
    <ProductPageShell
      activeNav="weekly"
      dateLabel={weeklyData.dateLabel}
      pillLabel="周视图"
      eyebrow={weeklyData.hero.eyebrow}
      title={weeklyData.hero.title}
      description={weeklyData.hero.description}
      note={weeklyData.hero.note}
      actions={weeklyData.heroActions}
      aside={
        <>
          <div className="plannerTop">
            <span>{weeklyData.spotlight.label}</span>
            <strong>{weeklyData.spotlight.value}</strong>
          </div>
          <p className="asideSubtitle">{weeklyData.spotlight.subtitle}</p>
          {weeklyData.spotlight.checkpoints.map((item) => (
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
        <SectionHeader title="一周概况" subtitle="先看覆盖率、备餐和预算" right="7 天" />
        <MetricCards items={weeklyData.overview} />
      </section>

      <section className="sectionBlock">
        <SectionHeader title="七天总览" subtitle="每天都有主题和可执行菜单" />
        <div className="stackGrid">
          {weeklyData.days.map((day) => {
            const current = weeklyStatuses[day.day] ?? { status: day.status, accent: day.accent };
            const currentMeal = current.meal;
            return (
            <article key={day.day} className="simpleCard dayCard" onClick={() => cycleMeal(day.day, 0)} style={{cursor:'pointer'}}>
              <div className="listItem dayCardHead">
                <div>
                  <b>{day.day}</b>
                  <span>{day.theme}</span>
                </div>
                <StatusSelect value={current} onChange={(next) => setWeeklyStatus(day.day, next)} />
              </div>
              {currentMeal && (
                <div style={{padding:'6px 0',marginTop:'4px',borderTop:'1px dashed var(--line)',fontSize:'.78rem',color:'var(--primary)'}}>
                  ✓ 已选晚餐：{currentMeal.title}
                </div>
              )}
              <div className="dayMeals">
                {day.meals.map((meal) => (
                  <div key={meal} className="detailRow">
                    <span className="detailDot" aria-hidden="true" />
                    <span>{meal}</span>
                  </div>
                ))}
              </div>
            </article>
          );})}
        </div>
      </section>

      <section className="sectionBlock">
        <SectionHeader title="周节奏" subtitle="把备餐、训练日和外食窗口说明白" />
        <article className="simpleCard">
          {weeklyData.cadence.map((item) => (
            <div key={item.title} className="listItem cadenceRow">
              <div>
                <b>{item.title}</b>
                <span>{item.desc}</span>
              </div>
              <StatusSelect value={{ status: item.status, accent: item.accent }} onChange={() => undefined} />
            </div>
          ))}
        </article>
      </section>

      <section className="sectionBlock">
        <SectionHeader title="批量策略" subtitle="让周计划真正落到厨房和预算" />
        <QuickActionGrid items={weeklyData.batchActions} />
      </section>
    </ProductPageShell>
  );
}
