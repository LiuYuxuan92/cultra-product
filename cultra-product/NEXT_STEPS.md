# C-Ultra 下一步建议

## 1. 先明确产品边界（MVP）
建议第一版只做这 6 个核心模块：

1. 今日首页 Dashboard
2. 三餐/加餐计划
3. 菜谱库与推荐菜
4. 每周计划
5. 购物清单
6. 提醒与偏好设置

## 2. 多端方案建议
### 推荐方案：React + Next.js + PWA + 移动端壳
优点：
- Web 先落地最快
- H5 / 桌面浏览器体验统一
- 后续可用 Capacitor 打包 iOS / Android
- 设计稿可较高还原

### 备选方案：Flutter
优点：
- 真正统一多端
- 移动端体验强
缺点：
- Web SEO / 内容型页面灵活度略差
- 从当前 HTML 视觉稿迁移成本更高

## 3. 我建议的开发顺序
### Phase 0：产品定义
- 画信息架构
- 列用户故事
- 确定 MVP 字段

### Phase 1：前端静态产品化
- 把当前 HTML 拆成组件
- 做响应式布局（mobile / tablet / desktop）
- 建一套 design tokens（色板、圆角、阴影、字号）

### Phase 2：可交互原型
- 首页 dashboard 数据联动
- 周计划可编辑
- 购物清单可勾选
- 菜谱详情可进入计划

### Phase 3：后端与数据
- 用户系统
- 菜谱/计划/提醒 API
- 数据持久化

### Phase 4：多端发布
- Web 正式版
- PWA
- Capacitor 打包 App

## 4. 下一步最值钱的产出
我建议下一步不要急着写后端，而是先做这 3 件事：

1. 产品功能清单（PRD Lite）
2. 数据模型草案
3. 前端项目脚手架

## 5. 推荐目录结构
```txt
cultra-product/
  README.md
  NEXT_STEPS.md
  prd.md
  data-model.md
  frontend/
  backend/
  assets/
```
