'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

type Accent = 'ok' | 'warm';

type StatusRecord = Record<string, { status: string; accent: Accent }>;
type ChecklistRecord = Record<string, boolean>;

type ProductStateContextValue = {
  planStatuses: StatusRecord;
  weeklyStatuses: StatusRecord;
  shoppingChecks: ChecklistRecord;
  setPlanStatus: (key: string, value: { status: string; accent: Accent }) => void;
  setWeeklyStatus: (key: string, value: { status: string; accent: Accent }) => void;
  toggleShoppingCheck: (key: string, next?: boolean) => void;
};

const ProductStateContext = createContext<ProductStateContextValue | null>(null);
const STORAGE_KEY = 'cultra_product_state_v1';

export function ProductStateProvider({ children }: { children: React.ReactNode }) {
  const [planStatuses, setPlanStatuses] = useState<StatusRecord>({});
  const [weeklyStatuses, setWeeklyStatuses] = useState<StatusRecord>({});
  const [shoppingChecks, setShoppingChecks] = useState<ChecklistRecord>({});

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as {
        planStatuses?: StatusRecord;
        weeklyStatuses?: StatusRecord;
        shoppingChecks?: ChecklistRecord;
      };
      setPlanStatuses(parsed.planStatuses ?? {});
      setWeeklyStatuses(parsed.weeklyStatuses ?? {});
      setShoppingChecks(parsed.shoppingChecks ?? {});
    } catch {
      // noop
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ planStatuses, weeklyStatuses, shoppingChecks })
    );
  }, [planStatuses, weeklyStatuses, shoppingChecks]);

  const value = useMemo<ProductStateContextValue>(
    () => ({
      planStatuses,
      weeklyStatuses,
      shoppingChecks,
      setPlanStatus: (key, next) => setPlanStatuses((prev) => ({ ...prev, [key]: next })),
      setWeeklyStatus: (key, next) => setWeeklyStatuses((prev) => ({ ...prev, [key]: next })),
      toggleShoppingCheck: (key, next) =>
        setShoppingChecks((prev) => ({ ...prev, [key]: typeof next === 'boolean' ? next : !prev[key] }))
    }),
    [planStatuses, weeklyStatuses, shoppingChecks]
  );

  return <ProductStateContext.Provider value={value}>{children}</ProductStateContext.Provider>;
}

export function useProductState() {
  const context = useContext(ProductStateContext);
  if (!context) throw new Error('useProductState must be used within ProductStateProvider');
  return context;
}
