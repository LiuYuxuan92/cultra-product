import { ProductPageShell } from '@/components/product-page-shell';
import { SectionHeader } from '@/components/section-header';
import { shoppingData } from '@/mock/shopping';

export function ShoppingPage() {
  return (
    <ProductPageShell
      activeNav="shopping"
      dateLabel={shoppingData.dateLabel}
      pillLabel="采购页"
      eyebrow={shoppingData.hero.eyebrow}
      title={shoppingData.hero.title}
      description={shoppingData.hero.description}
      note={shoppingData.hero.note}
      actions={shoppingData.heroActions}
      aside={
        <>
          <div className="plannerTop">
            <span>{shoppingData.spotlight.label}</span>
            <strong>{shoppingData.spotlight.value}</strong>
          </div>
          <p className="asideSubtitle">{shoppingData.spotlight.subtitle}</p>
          {shoppingData.spotlight.checkpoints.map((item) => (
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
        <SectionHeader title="采购概况" subtitle="预算、品项和区域都先看清楚" right="同步计划" />
        <div className="statsGrid">
          {shoppingData.summary.map((metric) => (
            <article key={metric.label} className="statCard">
              <b>{metric.value}</b>
              <small>{metric.label}</small>
              <div className="trendTag">{metric.trend}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="sectionBlock">
        <SectionHeader title="分区清单" subtitle="按超市动线拆分，顺手完成采购" />
        <div className="stackGrid">
          {shoppingData.groups.map((group) => (
            <article key={group.title} className="simpleCard shoppingGroupCard">
              <div className="cardTitle">{group.title}</div>
              <p className="groupDesc">{group.desc}</p>
              {group.items.map((item) => (
                <label key={item.label} className="checkRow shoppingCheckRow">
                  <input type="checkbox" defaultChecked={item.checked} />
                  <span>{item.label}</span>
                </label>
              ))}
            </article>
          ))}
        </div>
      </section>

      <section className="sectionBlock">
        <SectionHeader title="替换建议" subtitle="缺货或超预算时依然保持计划结构" />
        <article className="simpleCard">
          {shoppingData.swaps.map((item) => (
            <div key={item.title} className="listItem cadenceRow">
              <div>
                <b>{item.title}</b>
                <span>{item.desc}</span>
              </div>
              <span className={item.accent === 'warm' ? 'labelWarm' : 'labelOk'}>{item.status}</span>
            </div>
          ))}
        </article>
      </section>

      <section className="sectionBlock">
        <article className="simpleCard trustCard">
          <div className="cardTitle">采购页这样更有用</div>
          <ul>
            {shoppingData.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </article>
      </section>
    </ProductPageShell>
  );
}
