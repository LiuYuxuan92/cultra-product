// Simple in-memory database for development
// In production, replace with real database (PostgreSQL, MySQL, etc.)

export interface User {
  id: string;
  email: string;
  nickname: string;
  calorieTarget: number;
  proteinTarget: number;
  waterTargetMl: number;
  tastePreferences: string[];
  dietaryRestrictions: string[];
  dislikedIngredients: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Recipe {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  tags: string[];
  mealTypes: string[];
  prepMinutes: number;
  calories?: number;
  proteinGrams?: number;
  carbsGrams?: number;
  fatGrams?: number;
  ingredients: { name: string; amount?: number; unit?: string }[];
  steps: { index: number; text: string }[];
  rating?: number;
  createdAt: string;
}

export interface DailyPlan {
  id: string;
  userId: string;
  date: string;
  status: 'draft' | 'active' | 'completed';
  meals: {
    id: string;
    type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
    recipeId?: string;
    customTitle?: string;
    status: 'planned' | 'locked' | 'done' | 'skipped';
    scheduledAt?: string;
  }[];
}

export interface WeeklyPlan {
  id: string;
  userId: string;
  weekStartDate: string;
  days: {
    date: string;
    lunch?: { recipeId?: string; status: string };
    dinner?: { recipeId?: string; status: string };
  }[];
}

export interface ShoppingItem {
  id: string;
  userId: string;
  name: string;
  amount?: number;
  unit?: string;
  checked: boolean;
  category?: string;
}

export interface Reminder {
  id: string;
  userId: string;
  type: 'meal' | 'snack' | 'water';
  title: string;
  message?: string;
  time: string;
  enabled: boolean;
}

// In-memory store
class Database {
  users: Map<string, User> = new Map();
  recipes: Map<string, Recipe> = new Map();
  dailyPlans: Map<string, DailyPlan> = new Map();
  weeklyPlans: Map<string, WeeklyPlan> = new Map();
  shoppingItems: Map<string, ShoppingItem> = new Map();
  reminders: Map<string, Reminder> = new Map();
  
  // User sessions (simple token -> userId)
  sessions: Map<string, string> = new Map();
}

export const db = new Database();

// Initialize with seed data
function initSeedData() {
  // Seed recipes
  const recipes: Recipe[] = [
    {
      id: 'r1',
      title: '低脂麻婆豆腐',
      subtitle: '川味经典',
      description: '保留川味灵魂，优化油盐比例，搭配糙米饭与时蔬',
      tags: ['川味', '低脂', '高蛋白'],
      mealTypes: ['dinner'],
      prepMinutes: 16,
      calories: 426,
      proteinGrams: 28,
      carbsGrams: 38,
      fatGrams: 14,
      ingredients: [
        { name: '北豆腐', amount: 2, unit: '盒' },
        { name: '牛肉末', amount: 300, unit: 'g' },
        { name: '青蒜', amount: 1, unit: '把' }
      ],
      steps: [
        { index: 1, text: '豆腐切块焯水' },
        { index: 2, text: '牛肉末炒香' },
        { index: 3, text: '加入调料和豆腐炖煮' }
      ],
      rating: 4.9,
      createdAt: new Date().toISOString()
    },
    {
      id: 'r2',
      title: '南瓜小米粥',
      subtitle: '暖胃早餐',
      description: '轻暖开胃，补足早间碳水',
      tags: ['快手', '暖胃', '早餐'],
      mealTypes: ['breakfast'],
      prepMinutes: 25,
      calories: 320,
      proteinGrams: 8,
      carbsGrams: 58,
      fatGrams: 4,
      ingredients: [
        { name: '南瓜', amount: 200, unit: 'g' },
        { name: '小米', amount: 50, unit: 'g' }
      ],
      steps: [
        { index: 1, text: '南瓜切块' },
        { index: 2, text: '小米洗净加水煮' }
      ],
      rating: 4.7,
      createdAt: new Date().toISOString()
    },
    {
      id: 'r3',
      title: '宫保鸡丁配杂粮饭',
      subtitle: '经典川味',
      description: '经典川味，蛋白丰富',
      tags: ['川味', '高蛋白', '正餐'],
      mealTypes: ['lunch'],
      prepMinutes: 20,
      calories: 580,
      proteinGrams: 32,
      carbsGrams: 65,
      fatGrams: 18,
      ingredients: [
        { name: '鸡胸肉', amount: 200, unit: 'g' },
        { name: '花生', amount: 30, unit: 'g' },
        { name: '杂粮饭', amount: 1, unit: '碗' }
      ],
      steps: [],
      rating: 4.8,
      createdAt: new Date().toISOString()
    }
  ];
  
  recipes.forEach(r => db.recipes.set(r.id, r));
}

initSeedData();
