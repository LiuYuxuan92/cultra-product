// Repository layer - calls real backend APIs
import { api } from '@/lib/api-client';
import { getDashboardSeed, recipeLibrary } from '@/services/mock/dashboard';
import type { Recipe, DailyPlan, WeeklyPlan, ShoppingList, Reminder, UserPreferences } from '@/types/api/contract';

// Default user for demo (in production, get from auth)
const DEFAULT_USER = 'demo_user';

export const homeRepository = {
  // Mix: use API for recipes, keep other data from mock for now
  getDashboard: async () => {
    const seed = getDashboardSeed();
    // Try to fetch recipes from API, fallback to mock
    try {
      const { recipes } = await api.recipes.list() as { recipes: any[] };
      if (recipes && recipes.length > 0) {
        // Use first recipe as featured
        seed.home.featuredDish = {
          ...seed.home.featuredDish,
          title: recipes[0].title,
          desc: recipes[0].description
        };
      }
    } catch (e) {
      // Fallback to mock - ignore API errors
    }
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
    try {
      const { recipes } = await api.recipes.list() as { recipes: any[] };
      return recipes.map(r => ({
        id: r.id,
        title: r.title,
        description: r.description,
        mealType: r.mealTypes?.[0] || 'dinner',
        prepMinutes: r.prepMinutes || 15,
        calories: r.calories,
        proteinGrams: r.proteinGrams,
        carbsGrams: r.carbsGrams,
        fatGrams: r.fatGrams,
        ingredients: r.ingredients || [],
        steps: r.steps || [],
        tags: r.tags || [],
        rating: r.rating || 4.5
      }));
    } catch (e) {
      // Fallback to mock
      const all = [
        ...recipeLibrary.breakfast.map(r => ({ ...r, type: 'breakfast' as const })),
        ...recipeLibrary.lunch.map(r => ({ ...r, type: 'lunch' as const })),
        ...recipeLibrary.dinner.map(r => ({ ...r, type: 'dinner' as const }))
      ];
      return all.map(r => ({
        id: `mock-${Math.random()}`,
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
    }
  },
  getByMealType: async (mealType: string): Promise<Recipe[]> => {
    try {
      const { recipes } = await api.recipes.list(mealType) as { recipes: any[] };
      return recipes.map(r => ({
        id: r.id,
        title: r.title,
        description: r.description,
        mealType: r.mealTypes?.[0] || mealType,
        prepMinutes: r.prepMinutes || 15,
        calories: r.calories,
        proteinGrams: r.proteinGrams,
        carbsGrams: r.carbsGrams,
        fatGrams: r.fatGrams,
        ingredients: r.ingredients || [],
        steps: r.steps || [],
        tags: r.tags || [],
        rating: r.rating || 4.5
      }));
    } catch (e) {
      return [];
    }
  }
};

export const planRepository = {
  getToday: async (userId = DEFAULT_USER) => {
    const today = new Date().toISOString().split('T')[0];
    try {
      const { plan } = await api.plans.get(userId, today);
      return plan;
    } catch (e) {
      // Fallback to mock - handled by product state
      return null;
    }
  }
};

export const weeklyRepository = {
  getCurrent: async () => {
    // Mock for now
    return null;
  }
};

export const shoppingRepository = {
  async getCurrent(userId = DEFAULT_USER) {
    try {
      const { items } = await api.shopping.list(userId) as { items: any[] };
      return {
        id: 'shopping-1',
        userId,
        items: items.map(i => ({
          id: i.id,
          name: i.name,
          amount: i.amount,
          unit: i.unit,
          checked: i.checked,
          category: i.category
        }))
      };
    } catch (e) {
      return null;
    }
  },
  async addItem(name: string, userId = DEFAULT_USER) {
    try {
      await api.shopping.add(userId, name);
      return true;
    } catch (e) {
      return false;
    }
  },
  async toggleItem(id: string, checked: boolean) {
    try {
      await api.shopping.toggle(id, checked);
      return true;
    } catch (e) {
      return false;
    }
  },
  async removeItem(id: string) {
    try {
      await api.shopping.remove(id);
      return true;
    } catch (e) {
      return false;
    }
  }
};

export const settingsRepository = {
  async getReminders(userId = DEFAULT_USER): Promise<Reminder[]> {
    try {
      const { reminders } = await api.reminders.list(userId) as { reminders: any[] };
      return reminders.map(r => ({
        id: r.id,
        userId: r.userId,
        type: r.type,
        title: r.title,
        message: r.message,
        time: r.time,
        enabled: r.enabled
      }));
    } catch (e) {
      return [];
    }
  },
  async updateReminder(id: string, enabled?: boolean, time?: string) {
    try {
      await api.reminders.update(id, enabled, time);
      return true;
    } catch (e) {
      return false;
    }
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
