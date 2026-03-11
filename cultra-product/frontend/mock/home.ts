export const homeData = {
  todayLabel: '星期三 · 3月11日',
  completionPercent: 78,
  dailyMode: 'Ultra Mode',
  hero: {
    eyebrow: '营养更精准 · 决策更轻松',
    title: '让每一餐\n都有把握',
    description:
      '保留视觉直观感：先看到今天热量、蛋白与完成度，再进入周计划、采购和提醒这些真实产品模块。',
    note: '✨ 今日推荐：晚餐偏轻盈，适合少油高纤组合'
  },
  metrics: [
    { value: '1860', label: '今日目标 kcal', trend: '↑ 4% 更稳' },
    { value: '92g', label: '蛋白质已规划', trend: '↑ 12% 提升' },
    { value: '2.1L', label: '建议饮水量', trend: '↑ 8% 充足' }
  ],
  plannerMeals: [
    { title: '早餐 · 南瓜小米粥', desc: '轻暖开胃，补足早间碳水', time: '08:00' },
    { title: '午餐 · 宫保鸡丁配杂粮饭', desc: '优先蛋白与稳定饱腹感', time: '12:30' }
  ],
  quickActions: [
    { tag: '智能推荐', title: '替换晚餐', desc: '按活动量自动换成更轻盈组合。' },
    { tag: '备餐效率', title: '生成采购单', desc: '按本周菜单汇总食材并自动去重。' },
    { tag: '训练日', title: '恢复餐模式', desc: '提高蛋白与恢复碳水，控制油脂。' },
    { tag: '节律管理', title: '添加加餐提醒', desc: '避免下午能量下滑，稳定晚餐食量。' }
  ],
  reminder: {
    title: '晚餐提醒已启动',
    desc: '建议在 19:10 前完成进食，今晚目标为低油高纤。'
  },
  featuredDish: {
    tag: 'FEATURED DISH',
    title: '低脂麻婆豆腐碗',
    desc: '保留川味灵魂，优化油盐比例，搭配糙米饭与时蔬，满足感和清爽度同时在线。',
    rating: '4.9',
    ratingLabel: '推荐指数',
    metrics: [
      { value: '426', label: 'kcal' },
      { value: '28g', label: '蛋白质' },
      { value: '16min', label: '备餐时间' }
    ],
    ingredients: ['北豆腐', '牛肉末', '青蒜', '糙米饭', '西兰花']
  },
  weeklyPreview: [
    { title: '周三 晚餐', desc: '番茄牛腩 + 青菜豆腐汤', status: '已锁定', accent: 'ok' },
    { title: '周四 午餐', desc: '蒜香鸡胸 + 藜麦沙拉', status: '待确认', accent: 'warm' },
    { title: '周五 晚餐', desc: '家常鱼片 + 菌菇时蔬', status: '已锁定', accent: 'ok' }
  ],
  shoppingList: {
    title: '购物清单',
    items: [
      { label: '北豆腐 2 盒', checked: true },
      { label: '牛肉末 300g', checked: false },
      { label: '小番茄 1 盒', checked: false },
      { label: '西兰花 2 颗', checked: false }
    ],
    note: '还差 3 项，建议今晚回家前采购。'
  },
  trustPoints: [
    '保留上一版更直观的指标卡和圆形完成度图。',
    '把周计划、购物清单、提醒作为下半屏补充，而不是喧宾夺主。',
    '既像真实产品页，也保住了第一眼的高级感和识别度。'
  ],
  bottomNav: ['首页', '计划', '发现', '我的']
};

export type HomeData = typeof homeData;
