const quickActions = [
  { title: '替换晚餐', desc: '按活动量自动切换为更轻盈组合' },
  { title: '生成采购单', desc: '按本周菜单汇总并去重食材' },
  { title: '恢复餐模式', desc: '提高蛋白与恢复碳水' },
  { title: '添加加餐提醒', desc: '避免下午能量下滑' }
];

const weeklyPreview = [
  { day: '周三 晚餐', meal: '番茄牛腩 + 青菜豆腐汤', status: '已锁定' },
  { day: '周四 午餐', meal: '蒜香鸡胸 + 藜麦沙拉', status: '待确认' },
  { day: '周五 晚餐', meal: '家常鱼片 + 菌菇时蔬', status: '已锁定' }
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero card">
        <div className="hero-top">
          <div>
            <p className="eyebrow">C-Ultra</p>
            <h1>让每一餐都有把握</h1>
            <p className="hero-copy">
              这是多端产品化的前端起点。下一步会把当前视觉稿拆成真实可复用的产品组件。
            </p>
          </div>
          <button className="ghost-btn">主题</button>
        </div>

        <div className="metric-row">
          <div className="metric card-inner"><strong>1860</strong><span>今日目标 kcal</span></div>
          <div className="metric card-inner"><strong>92g</strong><span>已规划蛋白</span></div>
          <div className="metric card-inner"><strong>78%</strong><span>完成度</span></div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-head">
          <h2>快捷操作</h2>
          <span>高频任务</span>
        </div>
        <div className="grid2">
          {quickActions.map((item) => (
            <article key={item.title} className="quick-card card">
              <strong>{item.title}</strong>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-head">
          <h2>每周计划预览</h2>
          <span>真实产品模块</span>
        </div>
        <div className="card list-card">
          {weeklyPreview.map((item) => (
            <div className="list-row" key={item.day}>
              <div>
                <strong>{item.day}</strong>
                <p>{item.meal}</p>
              </div>
              <span className="status-chip">{item.status}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
