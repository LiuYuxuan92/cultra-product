// Repository layer - abstracts data access
// In the future, this will call the actual API instead of mock services

import { getHomeData } from '@/services/mock/home';
import { getPlanData } from '@/services/mock/plan';
import { getWeeklyData } from '@/services/mock/weekly';
import { getShoppingData } from '@/services/mock/shopping';
import { getDashboardSeed, recipeLibrary } from '@/services/mock/dashboard';
import type { Recipe, DailyPlan, WeeklyPlan, ShoppingList, Reminder, UserPreferences } from '@/types/api/contract';

// Mock data repositories
// These will be replaced with actual API calls in Phase 3

export const homeRepository = {
  getDashboard: async () => {
    const seed = getDashboardSeed();
    return {
      home: seed.home,
      plan: seed.plan,
      weekly: seed.weekly,
      shopping: seed.shopping
    };
  }
};

export const recipeRepository = {
  getAll: async (): Promise<Recipe[]> => {
    const all = [
      ...recipeLibrary.breakfast.map(r => ({ ...r, id: `r-${Math.random()}`, type: 'breakfast' as const })),
      ...recipeLibrary.lunch.map(r => ({ ...r, id: `r-${Math.random()}`, type: 'lunch' as const })),
      ...recipeLibrary.dinner.map(r => ({ ...r, id: `r-${Math.random()}`, type: 'dinner' as const }))
    ];
    return all.map(r => ({
      id: r.id || `recipe-${Math.random()}`,
      title: r.title,
      description: r.desc,
      mealType: r.type,
      prepMinutes: 15,
      calories: r.calories,
      proteinGrams: r.protein,
      carbsGrams: r.carbs,
      fatGrams: r.fat,
      ingredients: [],
      steps: [],
      tags: [],
      rating: 4.5
    }));
  },
  getByMealType: async (mealType: string) => {
    const lib = recipeLibrary as Record<string, any[]>;
    const meals = lib[mealType] || [];
    return meals.map(r => ({
      id: `recipe-${Math.random()}`,
      title: r.title,
      description: r.desc,
      mealType,
      prepMinutes: 15,
      calories: r.calories,
      proteinGrams: r.protein,
      carbsGrams: r.carbs,
      fatGrams: r.fat,
      ingredients: [],
      steps: [],
      tags: [],
      rating: 4.5
    }));
  }
};

export const planRepository = {
  getToday: async () => {
    return getPlanData();
  }
};

export const weeklyRepository = {
  getCurrent: async () => {
    return getWeeklyData();
  }
};

export const shoppingRepository = {
  getCurrent: async () => {
    return getShoppingData();
  }
};

export const settingsRepository = {
  getReminders: async (): Promise<Reminder[]> => {
    return [
      { id: '1', userId: '', type: 'breakfast', time: '07:30', enabled: true },
      { id: '2', userId: '', type: 'lunch', time: '12:00', enabled: true },
      { id: '3', userId: '', type: 'dinner', time: '18:30', enabled: true },
      { id: '4', userId: '', type: 'snack', time: '15:30', enabled: false },
      { id: '5', userId: '', type: 'water', time: '每2小时', enabled: true }
    ];
  },
  getPreferences: async (): Promise<UserPreferences> => {
    return {
      calorieTarget: 1800,
      proteinTarget: 100,
      tastePreferences: ['川味', '家常'],
      dietaryRestrictions: []
    };
  }
};
