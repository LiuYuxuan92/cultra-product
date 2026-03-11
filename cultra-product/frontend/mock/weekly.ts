export const weeklyData = {
  dateLabel: '3 月 · 第 2 周',
  hero: {
    eyebrow: '周维度总览 · 负担更低',
    title: ['先看七天节奏', '再决定怎么吃'],
    description:
      '把训练日、恢复日、外食窗口和批量备餐放在同一视图里，让一周计划更像真实产品，而不是只停留在灵感展示。',
    note: '✨ 本周主题：三天高蛋白主线，两天轻负担恢复。'
  },
  heroActions: [
    { href: '/plan', label: '进入日计划', variant: 'primary' },
    { href: '/shopping', label: '同步采购单', variant: 'secondary' }
  ],
  spotlight: {
    label: '周完成率',
    value: '82%',
    subtitle: '已确认 5 / 7 天菜单，2 天保留弹性',
    checkpoints: [
      { title: '高峰日', desc: '周一 / 周四 补足碳水与蛋白', time: '2 天' },
      { title: '恢复日', desc: '周三 / 周日 低油高纤为主', time: '2 天' },
      { title: '外食窗', desc: '周五 晚餐保留外出选择', time: '1 次' }
    ]
  },
  overview: [
    { value: '13', label: '已规划餐次', trend: '覆盖 93%' },
    { value: '2 次', label: '集中备餐', trend: '周二/周六' },
    { value: '¥286', label: '预计花费', trend: '低于预算 9%' }
  ],
  days: [
    {
      day: '周一',
      theme: '训练增强',
      status: '已锁定',
      accent: 'ok',
      meals: ['鸡蛋牛油果吐司', '照烧鸡腿饭', '虾仁蔬菜意面']
    },
    {
      day: '周二',
      theme: '平稳执行',
      status: '已锁定',
      accent: 'ok',
      meals: ['酸奶燕麦杯', '牛肉藜麦碗', '番茄豆腐锅']
    },
    {
      day: '周三',
      theme: '恢复日',
      status: '微调中',
      accent: 'warm',
      meals: ['南瓜小米粥', '烤鸡胸沙拉', '菌菇鱼片汤']
    },
    {
      day: '周四',
      theme: '训练增强',
      status: '已锁定',
      accent: 'ok',
      meals: ['香蕉花生酸奶碗', '香煎三文鱼饭', '韩式牛肉卷']
    },
    {
      day: '周五',
      theme: '外食窗口',
      status: '待确认',
      accent: 'warm',
      meals: ['鸡蛋卷', '蒜香鸡胸沙拉', '外食预留']
    },
    {
      day: '周六',
      theme: '家庭备餐',
      status: '已锁定',
      accent: 'ok',
      meals: ['法式吐司', '牛腩杂粮饭', '蔬菜豆腐煲']
    },
    {
      day: '周日',
      theme: '轻盈收尾',
      status: '待确认',
      accent: 'warm',
      meals: ['莓果酸奶杯', '鸡肉意面沙拉', '山药排骨汤']
    }
  ],
  cadence: [
    { title: '集中备餐节点', desc: '周二晚处理鸡胸与切配蔬菜，周六补蛋白主菜。', status: '2 次完成', accent: 'ok' },
    { title: '高峰日补碳水', desc: '训练前后提升主食比例，但不额外加油脂。', status: '策略生效', accent: 'ok' },
    { title: '外食兜底方案', desc: '优先日式 / 粤式清淡组合，饮料改无糖。', status: '保持弹性', accent: 'warm' }
  ],
  batchActions: [
    { tag: '批量准备', title: '基础蛋白两次做完', desc: '鸡胸、牛腩两条主线覆盖 5 餐。' },
    { tag: '蔬菜结构', title: '一周至少四种颜色', desc: '绿叶、菌菇、番茄和南瓜轮换。' },
    { tag: '预算控制', title: '高单价食材只放两餐', desc: '三文鱼与牛排不同时出现。' },
    { tag: '恢复体感', title: '周三周日降低油感', desc: '帮助一周执行更有余地。' }
  ]
} as const;
