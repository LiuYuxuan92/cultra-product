import { ProductPageShell } from '@/components/product-page-shell';
import { SectionHeader } from '@/components/section-header';
import { planData } from '@/mock/plan';

export function PlanPage() {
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
        <div className="statsGrid">
          {planData.metrics.map((metric) => (
            <article key={metric.label} className="statCard">
              <b>{metric.value}</b>
              <small>{metric.label}</small>
              <div className="trendTag">{metric.trend}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="sectionBlock">
        <SectionHeader title="餐次模块" subtitle="按执行顺序拆分，而不是只看菜名" />
        <div className="stackGrid">
          {planData.mealBlocks.map((block) => (
            <article key={block.title} className="simpleCard planCard">
              <div className="listItem planCardHead">
                <div>
                  <b>{block.title}</b>
                  <span>{block.desc}</span>
                </div>
                <span className={block.accent === 'warm' ? 'labelWarm' : 'labelOk'}>{block.status}</span>
              </div>
              <div className="detailList">
                {block.items.map((item) => (
                  <div key={item} className="detailRow">
                    <span className="detailDot" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sectionBlock">
        <SectionHeader title="调节方案" subtitle="临时变化也能保持整体结构" />
        <div className="actionsGrid">
          {planData.adjustments.map((action) => (
            <article key={action.title} className="quickCard">
              <span className="quickTag">{action.tag}</span>
              <div>
                <b>{action.title}</b>
                <p>{action.desc}</p>
              </div>
            </article>
          ))}
        </div>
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
