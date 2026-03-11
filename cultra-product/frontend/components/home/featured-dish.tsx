import type { HomeData } from '@/mock/home';

import { SectionHeader } from '@/components/home/section-header';

type FeaturedDishProps = {
  dish: HomeData['featuredDish'];
  onAddToPlan: () => void;
};

export function FeaturedDish({ dish, onAddToPlan }: FeaturedDishProps) {
  return (
    <section className="sectionBlock">
      <SectionHeader title="本周主打" subtitle="保留上一版高级感的主推荐卡" right="可直接进计划" />
      <article className="featuredCard">
        <div className="featuredHead">
          <div>
            <span className="dishTag">{dish.tag}</span>
            <h4>{dish.title}</h4>
            <p>{dish.desc}</p>
          </div>
          <div className="ratingBox">
            <span>{dish.ratingLabel}</span>
            <strong>{dish.rating}</strong>
          </div>
        </div>
        <div className="dishArt" aria-hidden="true" />
        <div className="dishMetrics">
          {dish.metrics.map((metric) => (
            <div key={metric.label}>
              <b>{metric.value}</b>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
        <div className="chipRow">
          {dish.ingredients.map((ingredient) => (
            <span key={ingredient} className="chip">
              {ingredient}
            </span>
          ))}
        </div>
        <div className="featuredFoot">
          <button className="btnPrimary featuredBtn" onClick={onAddToPlan}>加入今日菜单</button>
          <button className="saveButton" type="button">
            ♡
          </button>
        </div>
      </article>
    </section>
  );
}
