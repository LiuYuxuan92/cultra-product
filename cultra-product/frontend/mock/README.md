# Mock Data

当前 mock 分层：
- `home.ts`：首页聚合视图
- `plan.ts`：今日计划页
- `weekly.ts`：周计划页
- `shopping.ts`：购物页

## 统一原则
1. 共享结构优先走 `types/product.ts`
2. 页面 mock 只保留页面特有字段
3. 同类 UI（指标卡、状态标签、快捷操作）尽量复用统一类型

## 下一步
后面可以继续抽：
- shared `MetricCard[]`
- shared `QuickAction[]`
- shared `StatusItem[]`
- 最后再升级成 mock API 层
