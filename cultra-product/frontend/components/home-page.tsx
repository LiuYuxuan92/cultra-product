import { BottomNav } from '@/components/home/bottom-nav';
import { DashboardMetrics } from '@/components/home/dashboard-metrics';
import { FeaturedDish } from '@/components/home/featured-dish';
import { HeroSection } from '@/components/home/hero-section';
import { QuickActions } from '@/components/home/quick-actions';
import { ReminderBanner } from '@/components/home/reminder-banner';
import { SectionHeader } from '@/components/home/section-header';
import { ShoppingPreview } from '@/components/home/shopping-preview';
import { WeeklyPreview } from '@/components/home/weekly-preview';
import { getHomeData } from '@/services/mock/home';

export function HomePage() {
  const homeData = getHomeData();

  return (
    <main className="appShell">
      <HeroSection
        todayLabel={homeData.todayLabel}
        hero={homeData.hero}
        dailyMode={homeData.dailyMode}
        completionPercent={homeData.completionPercent}
        plannerMeals={homeData.plannerMeals}
      />

      <DashboardMetrics metrics={homeData.metrics} />

      <QuickActions actions={homeData.quickActions} />

      <ReminderBanner reminder={homeData.reminder} />

      <FeaturedDish dish={homeData.featuredDish} />

      <section className="sectionBlock">
        <SectionHeader title="真实产品模块" subtitle="补上周计划与清单，不破坏整体美感" />
        <div className="weeklyGrid">
          <WeeklyPreview items={homeData.weeklyPreview} />
          <ShoppingPreview shoppingList={homeData.shoppingList} />
        </div>
      </section>

      <section className="sectionBlock">
        <article className="simpleCard trustCard">
          <div className="cardTitle">这一版为什么更平衡</div>
          <ul>
            {homeData.trustPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      </section>

      <BottomNav items={homeData.bottomNav} />
    </main>
  );
}
