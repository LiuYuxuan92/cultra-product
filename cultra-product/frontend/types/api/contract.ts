// API Contract - Types for future backend integration
// This file defines the contract between frontend and backend

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface Recipe {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  mealType: MealType;
  prepMinutes: number;
  calories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
  ingredients: { name: string; amount?: number; unit?: string }[];
  steps: { index: number; text: string }[];
  tags: string[];
  rating: number;
}

export interface DailyPlan {
  id: string;
  userId: string;
  date: string;
  meals: MealSlot[];
}

export interface MealSlot {
  id: string;
  type: MealType;
  recipeId?: string;
  customTitle?: string;
  status: 'planned' | 'locked' | 'done' | 'skipped';
  scheduledAt?: string;
}

export interface WeeklyPlan {
  id: string;
  userId: string;
  weekStartDate: string;
  days: WeeklyDay[];
}

export interface WeeklyDay {
  date: string;
  lunch?: MealSlot;
  dinner?: MealSlot;
}

export interface ShoppingItem {
  id: string;
  name: string;
  amount?: number;
  unit?: string;
  checked: boolean;
  category: string;
}

export interface ShoppingList {
  id: string;
  userId: string;
  weekId: string;
  items: ShoppingItem[];
}

export interface Reminder {
  id: string;
  userId: string;
  type: MealType | 'water';
  time: string;
  enabled: boolean;
}

export interface UserPreferences {
  calorieTarget: number;
  proteinTarget: number;
  tastePreferences: string[];
  dietaryRestrictions: string[];
}

// API Methods (to be implemented)
export interface CUltraAPI {
  // Home
  getHomeData(): Promise<{ dailyPlan: DailyPlan; weeklyPlan: WeeklyPlan; shoppingList: ShoppingList }>;
  
  // Recipes
  getRecipes(mealType?: MealType): Promise<Recipe[]>;
  getRecipeById(id: string): Promise<Recipe>;
  
  // Daily Plan
  getDailyPlan(date: string): Promise<DailyPlan>;
  updateMealSlot(planId: string, slotId: string, data: Partial<MealSlot>): Promise<MealSlot>;
  
  // Weekly Plan
  getWeeklyPlan(weekStart: string): Promise<WeeklyPlan>;
  updateDayMeal(planId: string, date: string, mealType: MealType, recipeId: string): Promise<WeeklyDay>;
  
  // Shopping
  getShoppingList(weekId: string): Promise<ShoppingList>;
  addShoppingItem(listId: string, item: Omit<ShoppingItem, 'id'>): Promise<ShoppingItem>;
  toggleShoppingItem(itemId: string, checked: boolean): Promise<ShoppingItem>;
  removeShoppingItem(itemId: string): Promise<void>;
  
  // Reminders
  getReminders(): Promise<Reminder[]>;
  updateReminder(id: string, data: Partial<Reminder>): Promise<Reminder>;
  
  // User
  getPreferences(): Promise<UserPreferences>;
  updatePreferences(data: Partial<UserPreferences>): Promise<UserPreferences>;
}

// Mock implementation placeholder
export const apiContract: CUltraAPI = {
  // TODO: Implement with actual fetch calls
  getHomeData: async () => { throw new Error('Not implemented'); },
  getRecipes: async () => { throw new Error('Not implemented'); },
  getRecipeById: async () => { throw new Error('Not implemented'); },
  getDailyPlan: async () => { throw new Error('Not implemented'); },
  updateMealSlot: async () => { throw new Error('Not implemented'); },
  getWeeklyPlan: async () => { throw new Error('Not implemented'); },
  updateDayMeal: async () => { throw new Error('Not implemented'); },
  getShoppingList: async () => { throw new Error('Not implemented'); },
  addShoppingItem: async () => { throw new Error('Not implemented'); },
  toggleShoppingItem: async () => { throw new Error('Not implemented'); },
  removeShoppingItem: async () => { throw new Error('Not implemented'); },
  getReminders: async () => { throw new Error('Not implemented'); },
  updateReminder: async () => { throw new Error('Not implemented'); },
  getPreferences: async () => { throw new Error('Not implemented'); },
  updatePreferences: async () => { throw new Error('Not implemented'); }
};
