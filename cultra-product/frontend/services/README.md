# Services

当前先提供 mock service 层：
- `services/mock/home.ts`
- `services/mock/plan.ts`
- `services/mock/weekly.ts`
- `services/mock/shopping.ts`

页面组件不再直接依赖 `mock/*.ts`，而是通过 service 获取数据。
这让后面切真实 API 时，只需要替换 service 实现。
