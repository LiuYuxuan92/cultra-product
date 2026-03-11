export const planData = {
  dateLabel: '第 11 周 · 执行中',
  hero: {
    eyebrow: '执行优先 · 餐次更清晰',
    title: ['把本周目标', '拆成今天能做的事'],
    description:
      '把热量、蛋白、备餐节奏和替换方案放在一个页面里，适合快速确认今天吃什么、怎么备、哪里需要微调。',
    note: '✨ 当前建议：晚餐优先高蛋白主菜，主食维持半份。'
  },
  heroActions: [
    { href: '/weekly', label: '查看周视图', variant: 'secondary' },
    { href: '/shopping', label: '打开采购单', variant: 'primary' }
  ],
  spotlight: {
    label: '今日主线',
    value: 'P 98g',
    subtitle: '蛋白优先，热量保持 1820 kcal 左右',
    checkpoints: [
      { title: '早餐', desc: '鸡蛋酸奶碗 + 蓝莓燕麦', time: '08:10' },
      { title: '午餐', desc: '香煎鸡胸 + 南瓜糙米', time: '12:20' },
      { title: '晚餐', desc: '番茄牛腩 + 蒜蓉生菜', time: '19:00' }
    ]
  },
  metrics: [
    { value: '1820', label: '日目标 kcal', trend: '较周均 -3%' },
    { value: '98g', label: '目标蛋白', trend: '训练日基线' },
    { value: '38min', label: '总备餐时间', trend: '可分两段完成' }
  ],
  mealBlocks: [
    {
      title: '早餐模块',
      desc: '先补蛋白与稳定碳水，避免上午饥饿反扑。',
      status: '已锁定',
      accent: 'ok',
      items: ['水煮蛋 2 枚', '无糖酸奶 220g', '燕麦 35g + 蓝莓']
    },
    {
      title: '午餐模块',
      desc: '提前一晚腌制鸡胸，午间直接复热。',
      status: '备餐中',
      accent: 'warm',
      items: ['鸡胸 160g', '南瓜 180g', '羽衣甘蓝沙拉']
    },
    {
      title: '晚餐模块',
      desc: '主食减半，增加蔬菜体积感。',
      status: '待确认',
      accent: 'warm',
      items: ['番茄牛腩 220g', '蒜蓉生菜', '米饭半份']
    }
  ],
  adjustments: [
    { tag: '高效备餐', title: '午晚餐联动', desc: '番茄底一次炖两份，晚上只补青菜。' },
    { tag: '加餐策略', title: '16:30 小补给', desc: '无糖拿铁 + 坚果，稳定晚餐食量。' },
    { tag: '外食预案', title: '可替换组合', desc: '日式定食优先烤鱼或鸡腿，主食半份。' },
    { tag: '恢复节律', title: '夜间轻收口', desc: '20:30 后只保留热饮，减少额外零食。' }
  ],
  macroFlow: [
    { label: '碳水', target: '175g', plan: '早餐 28g / 午餐 62g / 晚餐 38g / 加餐 16g' },
    { label: '蛋白', target: '98g', plan: '早餐 26g / 午餐 38g / 晚餐 30g / 加餐 4g' },
    { label: '脂肪', target: '56g', plan: '早餐 16g / 午餐 18g / 晚餐 17g / 加餐 5g' }
  ],
  focusCard: {
    tag: 'PLAN FOCUS',
    title: '晚餐控制不是少吃，是换结构',
    desc: '晚餐把油脂和精制碳水降下来，但保留高蛋白主菜和大份蔬菜，让满足感足够，执行更稳定。',
    rating: 'A+',
    ratingLabel: '执行难度',
    metrics: [
      { value: '7/10', label: '饱腹感' },
      { value: '12min', label: '复热时间' },
      { value: '1 次', label: '额外采购' }
    ],
    ingredients: ['牛腩底料', '番茄', '生菜', '糙米饭', '黑胡椒']
  }
} as const;
