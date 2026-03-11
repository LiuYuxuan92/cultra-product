import { ThemeToggle } from '@/components/theme/theme-toggle';
import type { HomeData } from '@/mock/home';

type HeroSectionProps = {
  todayLabel: HomeData['todayLabel'];
  hero: HomeData['hero'];
  dailyMode: HomeData['dailyMode'];
  completionPercent: HomeData['completionPercent'];
  plannerMeals: HomeData['plannerMeals'];
  onApplyPlan: () => void;
  onViewWeekly: () => void;
};

export function HeroSection({
  todayLabel,
  hero,
  dailyMode,
  completionPercent,
  plannerMeals,
  onApplyPlan,
  onViewWeekly
}: HeroSectionProps) {
  return (
    <section className="heroPanel">
      <div className="topbar">
        <div className="brand">
          <div className="badge">C</div>
          <div>
            <h1 className="brandTitle">C-Ultra</h1>
            <p className="subtle">高级饮食计划台</p>
          </div>
        </div>
        <ThemeToggle />
      </div>

      <div className="datePill">
        <span>今日计划</span>
        <strong>{todayLabel}</strong>
      </div>

      <div className="heroGrid">
        <div>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h2 className="heroTitle">
            {hero.title.split('\n').map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </h2>
          <p className="heroDesc">{hero.description}</p>
          <div className="heroActions">
            <button className="btnPrimary" onClick={onApplyPlan}>立即规划</button>
            <button className="btnSecondary" onClick={onViewWeekly}>查看周计划</button>
          </div>
          <div className="heroNote">{hero.note}</div>
        </div>

        <div className="plannerCard">
          <div className="plannerTop">
            <span>每日完成度</span>
            <strong>{dailyMode}</strong>
          </div>
          <div className="progressRing" style={{ ['--progress' as string]: String(completionPercent) }}>
            <div className="progressInner">
              <strong>{completionPercent}%</strong>
              <span>平衡摄入</span>
            </div>
          </div>
          {plannerMeals.map((meal) => (
            <div key={meal.title} className="plannerMeal">
              <div>
                <b>{meal.title}</b>
                <small>{meal.desc}</small>
              </div>
              <strong className="mealTime">{meal.time}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
