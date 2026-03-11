'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { BottomNav } from '@/components/home/bottom-nav';
import { DashboardMetrics } from '@/components/home/dashboard-metrics';
import { FeaturedDish } from '@/components/home/featured-dish';
import { HeroSection } from '@/components/home/hero-section';
import { QuickActions } from '@/components/home/quick-actions';
import { ReminderBanner } from '@/components/home/reminder-banner';
import { SectionHeader } from '@/components/home/section-header';
import { ShoppingPreview } from '@/components/home/shopping-preview';
import { WeeklyPreview } from '@/components/home/weekly-preview';
import { useProductState } from '@/components/product-state/product-state-provider';
import { getDashboardSeed } from '@/services/mock/dashboard';

export function HomePage() {
  const { home, plan, shopping, weekly } = getDashboardSeed();
  const router = useRouter();
  const {
    planStatuses,
    weeklyStatuses,
    shoppingChecks,
    applyTodayPlan,
    applyTodayPlanWithMeals,
    addFeaturedDishToPlan,
    generateShoppingList,
    feedback,
    setFeedback
  } = useProductState();

  // Calculate counts first
  const pendingPlanCount = plan.mealBlocks.filter((block) => {
    const current = planStatuses[block.title] ?? { status: block.status, accent: block.accent };
    return current.status !== '已锁定';
  }).length;
  const lockedPlanCount = 3 - pendingPlanCount;

  const shoppingItems: { label: string; checked: boolean }[] = shopping.groups.flatMap((group) =>
    [...group.items].map((item) => ({ label: item.label, checked: item.checked }))
  );
  const checkedCount = shoppingItems.filter((item) => shoppingChecks[item.label] ?? item.checked).length;
  const shoppingPercent = shoppingItems.length > 0 ? Math.round((checkedCount / shoppingItems.length) * 100) : 0;

  // Circle progress: blend plan locked + shopping completion
  const planProgress = lockedPlanCount / 3;
  const shoppingProgress = shoppingPercent / 100;
  const combinedProgress = Math.round(((planProgress * 0.6 + shoppingProgress * 0.4) * 100));

  // Get actual meals from plan statuses
  const getMealForBlock = (blockTitle: string, fallback: { title: string; desc: string; time: string }) => {
    const current = planStatuses[blockTitle];
    if (current?.status === '已锁定' && current.meal) {
      return current.meal;
    }
    return fallback;
  };

  const actualMeals = home.plannerMeals.map((meal) => {
    const blockKey = meal.title.split(' · ')[0] + '模块';
    return getMealForBlock(blockKey, meal);
  });

  // Dynamic metrics based on actual state
  const dynamicMetrics = [
    { 
      value: lockedPlanCount === 3 ? '1860' : lockedPlanCount === 2 ? '1720' : lockedPlanCount === 1 ? '1580' : '1440', 
      label: '日目标 kcal', 
      trend: lockedPlanCount === 3 ? '已锁定全部' : lockedPlanCount > 0 ? `已规划 ${lockedPlanCount}/3` : '待规划' 
    },
    { 
      value: lockedPlanCount === 3 ? '98g' : lockedPlanCount === 2 ? '76g' : lockedPlanCount === 1 ? '54g' : '32g', 
      label: '已规划蛋白', 
      trend: lockedPlanCount > 0 ? '↑ 随餐次增加' : '待加入' 
    },
    { 
      value: `${shoppingPercent}%`, 
      label: '采购完成度', 
      trend: checkedCount === shoppingItems.length ? '✓ 已备齐' : '继续补货' 
    }
  ];

  const shoppingPreview = {
    title: home.shoppingList.title,
    items: home.shoppingList.items.map((item) => ({
      ...item,
      checked: shoppingChecks[item.label] ?? item.checked
    })),
    note: `已完成 ${checkedCount}/${shoppingItems.length} 项采购 (${shoppingPercent}%)，${checkedCount === shoppingItems.length ? '本周食材已备齐。' : '还可继续补货。'}`
  };

  const weeklyPreview = home.weeklyPreview.map((item) => {
    const current = weeklyStatuses[item.title] ?? { status: item.status, accent: item.accent };
    return { ...item, status: current.status, accent: current.accent };
  });

  const reminder = {
    ...home.reminder,
    desc:
      pendingPlanCount > 0
        ? `还有 ${pendingPlanCount} 个餐次状态待确认，建议优先完成今天的计划锁定。`
        : '今日餐次都已锁定，接下来只需要按提醒执行即可。'
  };

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(null), 1800);
    return () => window.clearTimeout(timer);
  }, [feedback, setFeedback]);

  return (
    <main className="appShell">
      <HeroSection
        todayLabel={home.todayLabel}
        hero={home.hero}
        dailyMode={home.dailyMode}
        completionPercent={combinedProgress}
        plannerMeals={actualMeals}
        onApplyPlan={applyTodayPlanWithMeals}
        onViewWeekly={() => router.push('/weekly')}
      />

      <DashboardMetrics metrics={dynamicMetrics} />

      <QuickActions actions={home.quickActions} onGenerateShoppingList={generateShoppingList} />

      <ReminderBanner reminder={reminder} />

      <FeaturedDish dish={home.featuredDish} onAddToPlan={addFeaturedDishToPlan} />

      <section className="sectionBlock">
        <SectionHeader title="真实产品模块" subtitle="补上周计划与清单，不破坏整体美感" />
        <div className="weeklyGrid">
          <WeeklyPreview items={weeklyPreview} />
          <ShoppingPreview shoppingList={shoppingPreview} />
        </div>
      </section>

      <section className="sectionBlock">
        <article className="simpleCard trustCard">
          <div className="cardTitle">这一版为什么更平衡</div>
          <ul>
            {home.trustPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      </section>

      <BottomNav items={home.bottomNav} />
      {feedback ? <div className="toast show">{feedback}</div> : null}
    </main>
  );
}
