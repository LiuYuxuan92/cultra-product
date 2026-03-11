// API client - calls real backend APIs

const API_BASE = '/api';

async function fetchJSON(url: string, options?: RequestInit) {
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Request failed');
  }
  return res.json();
}

export const api = {
  // Auth
  auth: {
    register: (email: string, nickname?: string) =>
      fetchJSON(`${API_BASE}/auth/register`, {
        method: 'POST',
        body: JSON.stringify({ email, nickname }),
      }),
  },

  // Recipes
  recipes: {
    list: (mealType?: string) => {
      const url = mealType 
        ? `${API_BASE}/recipes?mealType=${mealType}` 
        : `${API_BASE}/recipes`;
      return fetchJSON(url);
    },
    get: (id: string) => fetchJSON(`${API_BASE}/recipes/${id}`),
  },

  // Plans
  plans: {
    get: (userId: string, date: string) =>
      fetchJSON(`${API_BASE}/plans?userId=${userId}&date=${date}`),
    create: (userId: string, date: string, meals?: any[]) =>
      fetchJSON(`${API_BASE}/plans`, {
        method: 'POST',
        body: JSON.stringify({ userId, date, meals }),
      }),
  },

  // Shopping
  shopping: {
    list: (userId: string) => fetchJSON(`${API_BASE}/shopping?userId=${userId}`),
    add: (userId: string, name: string, amount?: number, unit?: string, category?: string) =>
      fetchJSON(`${API_BASE}/shopping`, {
        method: 'POST',
        body: JSON.stringify({ userId, name, amount, unit, category }),
      }),
    toggle: (id: string, checked: boolean) =>
      fetchJSON(`${API_BASE}/shopping`, {
        method: 'PATCH',
        body: JSON.stringify({ id, checked }),
      }),
    remove: (id: string) => fetchJSON(`${API_BASE}/shopping?id=${id}`, { method: 'DELETE' }),
  },

  // Reminders
  reminders: {
    list: (userId: string) => fetchJSON(`${API_BASE}/reminders?userId=${userId}`),
    add: (userId: string, type: string, title: string, time: string, message?: string) =>
      fetchJSON(`${API_BASE}/reminders`, {
        method: 'POST',
        body: JSON.stringify({ userId, type, title, time, message }),
      }),
    update: (id: string, enabled?: boolean, time?: string, title?: string) =>
      fetchJSON(`${API_BASE}/reminders`, {
        method: 'PATCH',
        body: JSON.stringify({ id, enabled, time, title }),
      }),
  },
};
