export const shoppingData = {
  dateLabel: '本周采购清单',
  hero: {
    eyebrow: '按计划聚合 · 一次买齐',
    title: ['购物单不只是罗列', '而是服务计划执行'],
    description:
      '把食材按区域分组，再补上预算、替换建议和优先级，让采购页也延续首页那种高级但实用的感觉。',
    note: '✨ 建议先买蛋白和蔬菜，再补可替换主食。'
  },
  heroActions: [
    { href: '/plan', label: '回到日计划', variant: 'secondary' },
    { href: '/weekly', label: '查看周视图', variant: 'primary' }
  ],
  spotlight: {
    label: '采购进度',
    value: '9 / 14',
    subtitle: '核心食材已覆盖 64%，剩余多为补货项',
    checkpoints: [
      { title: '优先级 A', desc: '鸡胸、鸡蛋、北豆腐', time: '3 项' },
      { title: '优先级 B', desc: '番茄、生菜、蓝莓', time: '4 项' },
      { title: '优先级 C', desc: '燕麦、糙米、坚果', time: '7 项' }
    ]
  },
  summary: [
    { value: '¥286', label: '预计花费', trend: '低于预算 ¥28' },
    { value: '14', label: '总品项', trend: '已购 9 项' },
    { value: '3 家', label: '采购区域', trend: '蔬菜 / 蛋白 / 干货' }
  ],
  groups: [
    {
      title: '蔬菜与水果',
      desc: '优先买三天内会用到的鲜食材。',
      items: [
        { label: '生菜 2 颗', checked: true },
        { label: '番茄 6 个', checked: true },
        { label: '西兰花 2 颗', checked: false },
        { label: '蓝莓 2 盒', checked: false }
      ]
    },
    {
      title: '蛋白主线',
      desc: '直接决定本周执行稳定度。',
      items: [
        { label: '鸡胸 900g', checked: true },
        { label: '鸡蛋 12 枚', checked: true },
        { label: '北豆腐 3 盒', checked: false },
        { label: '牛腩 600g', checked: false }
      ]
    },
    {
      title: '主食与补给',
      desc: '保留一部分替换弹性，不需要全部囤满。',
      items: [
        { label: '燕麦 1 袋', checked: true },
        { label: '糙米 1 袋', checked: false },
        { label: '全麦意面 1 盒', checked: true },
        { label: '原味坚果 1 包', checked: false }
      ]
    }
  ],
  swaps: [
    { title: '鸡胸缺货时', desc: '可换去皮鸡腿，但减少额外用油。', status: '同等优先', accent: 'ok' },
    { title: '蓝莓价格偏高时', desc: '可换草莓或冷冻莓果，控制成本。', status: '预算更优', accent: 'ok' },
    { title: '牛腩准备时间不足', desc: '改瘦牛肉片，烹饪时间更短。', status: '执行更轻', accent: 'warm' }
  ],
  notes: [
    '先完成周前三天的关键食材，避免一次买太满导致浪费。',
    '高单价食材以计划中出现次数为准，不额外囤货。',
    '采购完成后可直接回写到日计划与周视图。'
  ]
} as const;
