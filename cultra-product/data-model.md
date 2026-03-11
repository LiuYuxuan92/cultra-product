# C-Ultra 数据模型（MVP 草案）

## 1. User
```ts
User {
  id: string
  nickname: string
  timezone: string
  goalType: 'balance' | 'fat-loss' | 'muscle-gain' | 'custom'
  calorieTarget?: number
  proteinTarget?: number
  waterTargetMl?: number
  tastePreferences: string[]
  dietaryRestrictions: string[]
  dislikedIngredients: string[]
  createdAt: string
  updatedAt: string
}
```

## 2. Recipe
```ts
Recipe {
  id: string
  title: string
  subtitle?: string
  description: string
  tags: string[]
  mealTypes: ('breakfast' | 'lunch' | 'dinner' | 'snack')[]
  prepMinutes: number
  calories?: number
  proteinGrams?: number
  carbsGrams?: number
  fatGrams?: number
  ingredients: RecipeIngredient[]
  steps: RecipeStep[]
  coverImage?: string
  recommendationScore?: number
  isFeatured?: boolean
  createdAt: string
  updatedAt: string
}

RecipeIngredient {
  name: string
  amount?: number
  unit?: string
}

RecipeStep {
  index: number
  text: string
}
```

## 3. DailyPlan
```ts
DailyPlan {
  id: string
  userId: string
  date: string // YYYY-MM-DD
  status: 'draft' | 'active' | 'completed'
  calorieTarget?: number
  proteinTarget?: number
  waterTargetMl?: number
  completionPercent?: number
  meals: MealPlan[]
  createdAt: string
  updatedAt: string
}
```

## 4. MealPlan
```ts
MealPlan {
  id: string
  dailyPlanId: string
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  scheduledAt?: string
  status: 'planned' | 'done' | 'skipped'
  recipeId?: string
  customTitle?: string
  notes?: string
  calories?: number
  proteinGrams?: number
}
```

## 5. WeeklyPlan
```ts
WeeklyPlan {
  id: string
  userId: string
  weekStartDate: string
  items: WeeklyPlanItem[]
  createdAt: string
  updatedAt: string
}

WeeklyPlanItem {
  id: string
  date: string
  mealType: 'lunch' | 'dinner'
  recipeId?: string
  customTitle?: string
  status: 'locked' | 'pending'
}
```

## 6. ShoppingList
```ts
ShoppingList {
  id: string
  userId: string
  sourceType: 'daily-plan' | 'weekly-plan'
  sourceId: string
  status: 'active' | 'archived'
  items: ShoppingItem[]
  createdAt: string
  updatedAt: string
}

ShoppingItem {
  id: string
  name: string
  amount?: number
  unit?: string
  checked: boolean
  category?: string
}
```

## 7. Reminder
```ts
Reminder {
  id: string
  userId: string
  type: 'meal' | 'snack' | 'water'
  title: string
  message?: string
  scheduledAt: string
  enabled: boolean
  relatedDailyPlanId?: string
  relatedMealPlanId?: string
}
```

## 8. 首页聚合视图（Frontend ViewModel）
首页不一定直接吃原始表，要有聚合结构：

```ts
HomeDashboardVM {
  today: {
    dateLabel: string
    calorieTarget: number
    plannedProtein: number
    waterTargetMl: number
    completionPercent: number
  }
  meals: MealPlan[]
  featuredRecipe?: Recipe
  weeklyPreview: WeeklyPlanItem[]
  shoppingPreview: ShoppingItem[]
  reminders: Reminder[]
}
```

## 9. 推荐 API 草案
### 获取首页
`GET /api/home`

### 获取今日计划
`GET /api/daily-plans/:date`

### 更新餐次
`PATCH /api/meal-plans/:id`

### 获取推荐菜
`GET /api/recipes/recommended`

### 获取周计划
`GET /api/weekly-plans/current`

### 获取购物清单
`GET /api/shopping-lists/current`

## 10. 关系总结
- User 1:N DailyPlan
- DailyPlan 1:N MealPlan
- User 1:1 WeeklyPlan（按周滚动）
- WeeklyPlan / DailyPlan 可生成 ShoppingList
- MealPlan 可引用 Recipe
- Reminder 可关联 DailyPlan 或 MealPlan
