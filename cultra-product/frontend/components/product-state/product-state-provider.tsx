'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

type Accent = 'ok' | 'warm';

type MealContent = { title: string; desc: string; time: string };
type StatusRecord = Record<string, { status: string; accent: Accent; meal?: MealContent }>;
type ChecklistRecord = Record<string, boolean>;

type ProductStateContextValue = {
  planStatuses: StatusRecord;
  weeklyStatuses: StatusRecord;
  shoppingChecks: ChecklistRecord;
  shoppingListReady: boolean;
  feedback: string | null;
  setPlanStatus: (key: string, value: { status: string; accent: Accent; meal?: MealContent }) => void;
  setPlanMeal: (key: string, meal: MealContent) => void;
  setWeeklyStatus: (key: string, value: { status: string; accent: Accent }) => void;
  setWeeklyMeal: (key: string, meal: MealContent) => void;
  toggleShoppingCheck: (key: string, next?: boolean) => void;
  addShoppingItem: (label: string) => void;
  removeShoppingItem: (label: string) => void;
  applyTodayPlan: () => void;
  applyTodayPlanWithMeals: () => void;
  addFeaturedDishToPlan: () => void;
  generateShoppingList: () => void;
  setFeedback: (message: string | null) => void;
};

const ProductStateContext = createContext<ProductStateContextValue | null>(null);
const STORAGE_KEY = 'cultra_product_state_v1';

export function ProductStateProvider({ children }: { children: React.ReactNode }) {
  const [planStatuses, setPlanStatuses] = useState<StatusRecord>({});
  const [weeklyStatuses, setWeeklyStatuses] = useState<StatusRecord>({});
  const [shoppingChecks, setShoppingChecks] = useState<ChecklistRecord>({});
  const [shoppingListReady, setShoppingListReady] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as {
        planStatuses?: StatusRecord;
        weeklyStatuses?: StatusRecord;
        shoppingChecks?: ChecklistRecord;
        shoppingListReady?: boolean;
      };
      setPlanStatuses(parsed.planStatuses ?? {});
      setWeeklyStatuses(parsed.weeklyStatuses ?? {});
      setShoppingChecks(parsed.shoppingChecks ?? {});
      setShoppingListReady(parsed.shoppingListReady ?? false);
    } catch {
      // noop
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ planStatuses, weeklyStatuses, shoppingChecks, shoppingListReady })
    );
  }, [planStatuses, weeklyStatuses, shoppingChecks, shoppingListReady]);

  const value = useMemo<ProductStateContextValue>(
    () => ({
      planStatuses,
      weeklyStatuses,
      shoppingChecks,
      shoppingListReady,
      feedback,
      setPlanStatus: (key, next) => setPlanStatuses((prev) => ({ ...prev, [key]: next })),
      setPlanMeal: (key, meal) =>
        setPlanStatuses((prev) => ({
          ...prev,
          [key]: { ...prev[key], status: '已锁定', accent: 'ok', meal }
        })),
      setWeeklyStatus: (key, next) => setWeeklyStatuses((prev) => ({ ...prev, [key]: next })),
      setWeeklyMeal: (key, meal) =>
        setWeeklyStatuses((prev) => ({
          ...prev,
          [key]: { status: '已锁定', accent: 'ok', meal }
        })),
      toggleShoppingCheck: (key, next) =>
        setShoppingChecks((prev) => ({ ...prev, [key]: typeof next === 'boolean' ? next : !prev[key] })),
      addShoppingItem: (label) => {
        if (shoppingChecks[label]) return;
        setShoppingChecks((prev) => ({ ...prev, [label]: false }));
        setShoppingListReady(true);
        setFeedback(`已添加「${label}」到采购清单`);
      },
      removeShoppingItem: (label) => {
        setShoppingChecks((prev) => {
          const next = { ...prev };
          delete next[label];
          return next;
        });
        setFeedback(`已删除「${label}」`);
      },
      applyTodayPlan: () => {
        setPlanStatuses({
          '早餐模块': { status: '已锁定', accent: 'ok' },
          '午餐模块': { status: '已锁定', accent: 'ok' },
          '晚餐模块': { status: '已锁定', accent: 'ok' }
        });
        setFeedback('今日三餐已一键锁定');
      },
      applyTodayPlanWithMeals: () => {
        setPlanStatuses({
          '早餐模块': { 
            status: '已锁定', 
            accent: 'ok',
            meal: { title: '早餐 · 南瓜小米粥', desc: '轻暖开胃，补足早间碳水', time: '08:00' }
          },
          '午餐模块': { 
            status: '已锁定', 
            accent: 'ok',
            meal: { title: '午餐 · 宫保鸡丁配杂粮饭', desc: '优先蛋白与稳定饱腹感', time: '12:30' }
          },
          '晚餐模块': { 
            status: '已锁定', 
            accent: 'ok',
            meal: { title: '晚餐 · 低脂麻婆豆腐碗', desc: '保留川味灵魂，优化油盐比例', time: '19:10' }
          }
        });
        setFeedback('已生成完整今日计划，三餐已安排');
      },
      addFeaturedDishToPlan: () => {
        setPlanStatuses((prev) => ({
          ...prev,
          '晚餐模块': { 
            status: '已锁定', 
            accent: 'ok',
            meal: { title: '低脂麻婆豆腐碗', desc: '保留川味灵魂，优化油盐比例，搭配糙米饭与时蔬', time: '19:10' }
          }
        }));
        setFeedback('主推荐菜已加入今晚菜单');
      },
      generateShoppingList: () => {
        setShoppingListReady(true);
        setShoppingChecks((prev) => ({
          '北豆腐 2 盒': prev['北豆腐 2 盒'] ?? false,
          '牛肉末 300g': prev['牛肉末 300g'] ?? false,
          '小番茄 1 盒': prev['小番茄 1 盒'] ?? false,
          '西兰花 2 颗': prev['西兰花 2 颗'] ?? false
        }));
        setFeedback('采购清单已生成，可直接去采购页查看');
      },
      setFeedback
    }),
    [planStatuses, weeklyStatuses, shoppingChecks, shoppingListReady, feedback]
  );

  return <ProductStateContext.Provider value={value}>{children}</ProductStateContext.Provider>;
}

export function useProductState() {
  const context = useContext(ProductStateContext);
  if (!context) throw new Error('useProductState must be used within ProductStateProvider');
  return context;
}
