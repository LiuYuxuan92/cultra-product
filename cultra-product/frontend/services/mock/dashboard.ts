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
