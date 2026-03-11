import { homeData } from '@/mock/home';

function SectionHeader({ title, subtitle, right }: { title: string; subtitle: string; right?: string }) {
  return (
    <div className="sectionHead">
      <div>
        <h3>{title}</h3>
        <div className="subtle">{subtitle}</div>
      </div>
      {right ? <span className="subtle">{right}</span> : null}
    </div>
  );
}

export function HomePage() {
  return (
    <main className="appShell">
      <section className="heroPanel">
        <div className="topbar">
          <div className="brand">
            <div className="badge">C</div>
            <div>
              <h1 className="brandTitle">C-Ultra</h1>
              <p className="subtle">高级饮食计划台</p>
            </div>
          </div>
          <button className="themeButton" type="button">🌗</button>
        </div>

        <div className="datePill">
          <span>今日计划</span>
          <strong>{homeData.todayLabel}</strong>
        </div>

        <div className="heroGrid">
          <div>
            <p className="eyebrow">{homeData.hero.eyebrow}</p>
            <h2 className="heroTitle">
              {homeData.hero.title.split('\n').map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </h2>
            <p className="heroDesc">{homeData.hero.description}</p>
            <div className="heroActions">
              <button className="btnPrimary">立即规划</button>
              <button className="btnSecondary">查看周计划</button>
            </div>
            <div className="heroNote">{homeData.hero.note}</div>
          </div>

          <div className="plannerCard">
            <div className="plannerTop">
              <span>每日完成度</span>
              <strong>{homeData.dailyMode}</strong>
            </div>
            <div className="progressRing" style={{ ['--progress' as string]: String(homeData.completionPercent) }}>
              <div className="progressInner">
                <strong>{homeData.completionPercent}%</strong>
                <span>平衡摄入</span>
              </div>
            </div>
            {homeData.plannerMeals.map((meal) => (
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

      <section className="sectionBlock">
        <SectionHeader title="仪表盘" subtitle="今天的关键饮食指标" right="实时更新" />
        <div className="statsGrid">
          {homeData.metrics.map((metric) => (
            <article key={metric.label} className="statCard">
              <b>{metric.value}</b>
              <small>{metric.label}</small>
              <div className="trendTag">{metric.trend}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="sectionBlock">
        <SectionHeader title="快捷操作" subtitle="一键进入高频任务" />
        <div className="actionsGrid">
          {homeData.quickActions.map((action) => (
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
        <div className="reminderBanner">
          <div className="dot" />
          <div>
            <strong>{homeData.reminder.title}</strong>
            <p>{homeData.reminder.desc}</p>
          </div>
        </div>
      </section>

      <section className="sectionBlock">
        <SectionHeader title="本周主打" subtitle="保留上一版高级感的主推荐卡" right="可直接进计划" />
        <article className="featuredCard">
          <div className="featuredHead">
            <div>
              <span className="dishTag">{homeData.featuredDish.tag}</span>
              <h4>{homeData.featuredDish.title}</h4>
              <p>{homeData.featuredDish.desc}</p>
            </div>
            <div className="ratingBox">
              <span>{homeData.featuredDish.ratingLabel}</span>
              <strong>{homeData.featuredDish.rating}</strong>
            </div>
          </div>
          <div className="dishArt" aria-hidden="true" />
          <div className="dishMetrics">
            {homeData.featuredDish.metrics.map((metric) => (
              <div key={metric.label}>
                <b>{metric.value}</b>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
          <div className="chipRow">
            {homeData.featuredDish.ingredients.map((ingredient) => (
              <span key={ingredient} className="chip">{ingredient}</span>
            ))}
          </div>
          <div className="featuredFoot">
            <button className="btnPrimary featuredBtn">加入今日菜单</button>
            <button className="saveButton" type="button">♡</button>
          </div>
        </article>
      </section>

      <section className="sectionBlock">
        <SectionHeader title="真实产品模块" subtitle="补上周计划与清单，不破坏整体美感" />
        <div className="weeklyGrid">
          <article className="simpleCard">
            <div className="cardTitle">每周计划预览</div>
            {homeData.weeklyPreview.map((item) => (
              <div key={item.title} className="listItem">
                <div>
                  <b>{item.title}</b>
                  <span>{item.desc}</span>
                </div>
                <span className={item.accent === 'warm' ? 'labelWarm' : 'labelOk'}>{item.status}</span>
              </div>
            ))}
          </article>

          <article className="simpleCard">
            <div className="cardTitle">{homeData.shoppingList.title}</div>
            {homeData.shoppingList.items.map((item) => (
              <label key={item.label} className="checkRow">
                <input type="checkbox" defaultChecked={item.checked} />
                <span>{item.label}</span>
              </label>
            ))}
            <div className="shoppingNote">{homeData.shoppingList.note}</div>
          </article>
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

      <div className="bottomWrap">
        <nav className="bottomNav">
          {homeData.bottomNav.map((item, index) => (
            <button key={item} className={index === 0 ? 'navItem navItemActive' : 'navItem'} type="button">
              {item}
            </button>
          ))}
        </nav>
      </div>
    </main>
  );
}
