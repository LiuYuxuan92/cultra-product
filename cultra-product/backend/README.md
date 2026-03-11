# C-Ultra Backend

## 技术栈
- Next.js API Routes
- 轻量数据库（SQLite 本地开发，后续可切换 PostgreSQL/MySQL）

## 目录结构
```
backend/
  lib/
    db.ts         # 数据库连接
    models.ts     # 数据模型
  routes/
    auth.ts       # 认证相关
    recipes.ts    # 菜谱 API
    plans.ts      # 计划 API
    shopping.ts   # 购物 API
    reminders.ts  # 提醒 API
  middleware/
    auth.ts       # 认证中间件
```

## 开发顺序
1. 先搭建基础数据库连接
2. 用户认证（注册/登录）
3. 菜谱 CRUD
4. 计划 CRUD
5. 购物清单 CRUD
6. 提醒 CRUD
