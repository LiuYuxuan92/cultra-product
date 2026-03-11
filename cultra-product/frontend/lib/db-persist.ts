// SQLite-like database using JSON file for persistence
import fs from 'fs';
import path from 'path';

const DB_PATH = process.env.DB_PATH || path.join(process.cwd(), 'data', 'database.json');

interface Database {
  users: Record<string, any>;
  recipes: any[];
  dailyPlans: Record<string, any>;
  shoppingItems: Record<string, any>;
  reminders: Record<string, any>;
}

const defaultData: Database = {
  users: {},
  recipes: [
    { id: 'r1', title: '低脂麻婆豆腐碗', description: '嫩豆腐配麻辣酱，低脂高蛋白', mealTypes: ['lunch', 'dinner'], prepMinutes: 20, calories: 380, proteinGrams: 28, carbsGrams: 32, fatGrams: 12, ingredients: ['嫩豆腐', '猪肉末', '郫县豆瓣酱', '花椒', '蒜末'], steps: [{index:1,text:'豆腐切块焯水备用'}, {index:2,text:'炒香肉末加入调料'}, {index:3,'text':'加入豆腐炖煮5分钟'}] },
    { id: 'r2', title: '香煎三文鱼', description: 'Omega-3 丰富，优质蛋白', mealTypes: ['lunch', 'dinner'], prepMinutes: 15, calories: 420, proteinGrams: 35, carbsGrams: 8, fatGrams: 26, ingredients: ['三文鱼排', '柠檬', '迷迭香', '黑胡椒'], steps: [{index:1,text:'三文鱼撒盐和胡椒'}, {index:2,text:'热锅煎至两面金黄'}, {index:3,text:'挤柠檬汁食用'}] },
    { id: 'r3', title: '鸡胸肉沙拉', description: '高蛋白低脂沙拉', mealTypes: ['lunch'], prepMinutes: 12, calories: 320, proteinGrams: 38, carbsGrams: 12, fatGrams: 14, ingredients: ['鸡胸肉', '生菜', '小番茄', '橄榄油'], steps: [{index:1,text:'鸡胸肉煮熟切块'}, {index:2,text:'蔬菜洗净摆盘'}, {index:3,text:'淋上橄榄油'}] },
    { id: 'r4', title: '全麦三明治', description: '健康早餐选择', mealTypes: ['breakfast'], prepMinutes: 8, calories: 280, proteinGrams: 12, carbsGrams: 38, fatGrams: 8, ingredients: ['全麦面包', '鸡蛋', '生菜', '火腿'], steps: [{index:1,text:'煎鸡蛋'}, {index:2,text:'夹入面包'}, {index:3,text:'对半切开'}] },
    { id: 'r5', title: '燕麦粥', description: '膳食纤维丰富', mealTypes: ['breakfast'], prepMinutes: 10, calories: 220, proteinGrams: 8, carbsGrams: 42, fatGrams: 4, ingredients: ['燕麦', '牛奶', '蜂蜜', '坚果'], steps: [{index:1,text:'燕麦煮熟'}, {index:2,text:'加入牛奶'}, {index:3,text:'淋上蜂蜜'}] },
    { id: 'r6', title: '番茄牛腩面', description: '家常味道', mealTypes: ['lunch', 'dinner'], prepMinutes: 45, calories: 520, proteinGrams: 32, carbsGrams: 56, fatGrams: 18, ingredients: ['牛腩', '番茄', '面条', '番茄酱'], steps: [{index:1,text:'牛腩炖1小时'}, {index:2,text:'加入番茄'}, {index:3,text:'煮面加入汤汁'}] },
  ],
  dailyPlans: {},
  shoppingItems: {},
  reminders: {}
};

// Load or create database
function loadDB(): Database {
  try {
    if (fs.existsSync(DB_PATH)) {
      const data = fs.readFileSync(DB_PATH, 'utf-8');
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Failed to load DB:', e);
  }
  return { ...defaultData };
}

// Save database
function saveDB(data: Database) {
  try {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
  } catch (e) {
    console.error('Failed to save DB:', e);
  }
}

// In-memory cache
let db: Database | null = null;

export function getDB(): Database {
  if (!db) {
    db = loadDB();
  }
  return db;
}

export function save() {
  if (db) {
    saveDB(db);
  }
}

export const db_ops = {
  // Users
  getUser: (email: string) => getDB().users[email],
  createUser: (email: string, nickname?: string) => {
    const db = getDB();
    const id = `user_${Date.now()}`;
    db.users[email] = { id, email, nickname, createdAt: new Date().toISOString() };
    save();
    return db.users[email];
  },
  
  // Recipes
  getAllRecipes: () => getDB().recipes,
  getRecipeById: (id: string) => getDB().recipes.find(r => r.id === id),
  getRecipesByMealType: (mealType: string) => getDB().recipes.filter(r => r.mealTypes?.includes(mealType)),
  
  // Daily Plans
  getPlan: (userId: string, date: string) => {
    const key = `${userId}_${date}`;
    return getDB().dailyPlans[key] || null;
  },
  createOrUpdatePlan: (userId: string, date: string, meals: any[]) => {
    const key = `${userId}_${date}`;
    const db = getDB();
    const existing = db.dailyPlans[key];
    db.dailyPlans[key] = {
      id: existing?.id || `plan_${Date.now()}`,
      userId,
      date,
      status: existing?.status || 'draft',
      meals: meals || existing?.meals || []
    };
    save();
    return db.dailyPlans[key];
  },
  
  // Shopping
  getShoppingItems: (userId: string) => {
    const items = getDB().shoppingItems[userId] || [];
    return Array.isArray(items) ? items : [];
  },
  addShoppingItem: (userId: string, item: any) => {
    const db = getDB();
    if (!db.shoppingItems[userId]) {
      db.shoppingItems[userId] = [];
    }
    const newItem = { ...item, id: item.id || `shop_${Date.now()}`, checked: false };
    db.shoppingItems[userId].push(newItem);
    save();
    return newItem;
  },
  toggleShoppingItem: (id: string, checked: boolean) => {
    const db = getDB();
    for (const userId of Object.keys(db.shoppingItems)) {
      const items = db.shoppingItems[userId];
      const idx = items.findIndex((i: any) => i.id === id);
      if (idx !== -1) {
        items[idx].checked = checked;
        save();
        return items[idx];
      }
    }
    return null;
  },
  deleteShoppingItem: (id: string) => {
    const db = getDB();
    for (const userId of Object.keys(db.shoppingItems)) {
      const items = db.shoppingItems[userId];
      const idx = items.findIndex((i: any) => i.id === id);
      if (idx !== -1) {
        items.splice(idx, 1);
        save();
        return true;
      }
    }
    return false;
  },
  
  // Reminders
  getReminders: (userId: string) => {
    const reminders = getDB().reminders[userId] || [];
    return Array.isArray(reminders) ? reminders : [];
  },
  addReminder: (userId: string, reminder: any) => {
    const db = getDB();
    if (!db.reminders[userId]) {
      db.reminders[userId] = [];
    }
    const newReminder = { ...reminder, id: reminder.id || `remind_${Date.now()}`, enabled: true };
    db.reminders[userId].push(newReminder);
    save();
    return newReminder;
  },
  updateReminder: (id: string, updates: any) => {
    const db = getDB();
    for (const userId of Object.keys(db.reminders)) {
      const reminders = db.reminders[userId];
      const idx = reminders.findIndex((r: any) => r.id === id);
      if (idx !== -1) {
        reminders[idx] = { ...reminders[idx], ...updates };
        save();
        return reminders[idx];
      }
    }
    return null;
  },
};
