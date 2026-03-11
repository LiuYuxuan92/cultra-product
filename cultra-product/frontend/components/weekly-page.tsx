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
  const { weeklyStatuses, setWeeklyStatus } = useProductState();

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
            return (
            <article key={day.day} className="simpleCard dayCard">
              <div className="listItem dayCardHead">
                <div>
                  <b>{day.day}</b>
                  <span>{day.theme}</span>
                </div>
                <StatusSelect value={current} onChange={(next) => setWeeklyStatus(day.day, next)} />
              </div>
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
