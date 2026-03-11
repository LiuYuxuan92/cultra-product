import { homeData } from '@/mock/home';
import { planData } from '@/mock/plan';
import { shoppingData } from '@/mock/shopping';
import { weeklyData } from '@/mock/weekly';

export function getDashboardSeed() {
  return {
    home: homeData,
    plan: planData,
    shopping: shoppingData,
    weekly: weeklyData
  };
}

// Extended recipe library for meal selection
export const recipeLibrary = {
  breakfast: [
    { title: '早餐 · 南瓜小米粥', desc: '轻暖开胃，补足早间碳水', time: '08:00', calories: 320, protein: 8, carbs: 58, fat: 4 },
    { title: '早餐 · 鸡蛋酸奶碗', desc: '高蛋白低脂，饱腹感强', time: '08:00', calories: 280, protein: 18, carbs: 24, fat: 10 },
    { title: '早餐 · 燕麦蓝莓杯', desc: '复合碳水+抗氧化', time: '08:00', calories: 310, protein: 9, carbs: 52, fat: 6 },
    { title: '早餐 · 全麦吐司牛油果', desc: '健康脂肪+膳食纤维', time: '08:00', calories: 340, protein: 10, carbs: 38, fat: 16 },
    { title: '早餐 · 红薯鸡蛋羹', desc: '温热养胃', time: '08:00', calories: 290, protein: 14, carbs: 42, fat: 8 }
  ],
  lunch: [
    { title: '午餐 · 宫保鸡丁配杂粮饭', desc: '经典川味，蛋白丰富', time: '12:30', calories: 580, protein: 32, carbs: 65, fat: 18 },
    { title: '午餐 · 香煎鸡胸沙拉', desc: '低脂高蛋白', time: '12:30', calories: 420, protein: 38, carbs: 22, fat: 16 },
    { title: '午餐 · 牛肉藜麦碗', desc: '高质量蛋白碳水', time: '12:30', calories: 620, protein: 36, carbs: 58, fat: 22 },
    { title: '午餐 · 三文鱼蔬菜盒', desc: 'Omega-3 丰富', time: '12:30', calories: 480, protein: 28, carbs: 32, fat: 24 },
    { title: '午餐 · 番茄牛腩意面', desc: '家常暖心', time: '12:30', calories: 560, protein: 26, carbs: 68, fat: 16 }
  ],
  dinner: [
    { title: '晚餐 · 低脂麻婆豆腐', desc: '保留川味，优化油盐', time: '19:10', calories: 420, protein: 26, carbs: 38, fat: 14 },
    { title: '晚餐 · 番茄牛腩', desc: '家常炖菜，暖胃', time: '19:10', calories: 480, protein: 28, carbs: 42, fat: 16 },
    { title: '晚餐 · 蒜香鱼片', desc: '清淡高蛋白', time: '19:10', calories: 340, protein: 32, carbs: 18, fat: 12 },
    { title: '晚餐 · 虾仁蔬菜汤', desc: '轻盈无负担', time: '19:10', calories: 280, protein: 24, carbs: 22, fat: 8 },
    { title: '晚餐 · 菌菇鸡胸蒸', desc: '蒸汽保持营养', time: '19:10', calories: 320, protein: 30, carbs: 16, fat: 10 }
  ]
};

export const recipeTags = ['高蛋白', '低脂', '快手', '家常', '川味', '清淡', '温热'];
