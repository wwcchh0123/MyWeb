# 任务：现代化播客网站

**输入**: 来自 `/specs/001-podcast-landing-page/` 的设计文档
**先决条件**: plan.md (必需), research.md, data-model.md, contracts/

## 执行流程 (main)
```
1. 从功能目录加载 plan.md
   → 如果未找到：ERROR "未找到实现计划"
   → 提取：技术堆栈、库、结构
2. 加载可选设计文档：
   → data-model.md：提取实体 → 模型任务
   → contracts/：每个文件 → 合约测试任务
   → research.md：提取决策 → 设置任务
3. 按类别生成任务：
   → 设置：项目初始化、依赖、linting
   → 测试：合约测试、集成测试
   → 核心：模型、服务、CLI 命令
   → 集成：数据库、中间件、日志
   → 打磨：单元测试、性能、文档
4. 应用任务规则：
   → 不同文件 = 标记 [P] 为并行
   → 相同文件 = 顺序（无 [P]）
   → 实现前的测试 (TDD)
5. 顺序编号任务 (T001, T002...)
6. 生成依赖图
7. 创建并行执行示例
8. 验证任务完整性：
   → 所有合约都有测试？
   → 所有实体都有模型？
   → 所有端点都已实现？
9. 返回：SUCCESS（任务准备好执行）
```

## 格式：`[ID] [P?] 描述`
- **[P]**：可并行运行（不同文件，无依赖）
- 在描述中包含确切的文件路径

## 技术栈摘要
- **框架**：Next.js 14+ with App Router
- **语言**：TypeScript 5.x
- **样式**：Tailwind CSS
- **测试**：Jest, React Testing Library
- **数据**：静态 JSON（嵌入式模拟数据）

## 阶段 3.1：设置
- [ ] T001 使用 TypeScript 初始化 Next.js 项目：`npx create-next-app@latest . --typescript --tailwind --app --no-src-dir`
- [ ] T002 配置项目结构：创建目录 `src/components/`、`src/data/`、`src/types/`
- [ ] T003 [P] 配置 ESLint 和 Prettier：创建 `.eslintrc.json` 和 `.prettierrc`
- [ ] T004 [P] 使用 Husky 设置 Git hooks 进行预提交 linting
- [ ] T005 更新 `tsconfig.json` 添加路径别名：`@/components/*`、`@/data/*`、`@/types/*`

## 阶段 3.2：测试优先 (TDD) ⚠️ 必须在 3.3 之前完成

### 数据模式测试
- [ ] T006 [P] 为 Episode 实体创建类型验证测试：`tests/types/episode.test.ts`
- [ ] T007 [P] 为 FAQ 实体创建类型验证测试：`tests/types/faq.test.ts`
- [ ] T008 [P] 为 AboutContent 创建类型验证测试：`tests/types/about.test.ts`

### 组件测试
- [ ] T009 [P] 为 EpisodeCard 组件编写测试：`tests/components/EpisodeCard.test.tsx`
- [ ] T010 [P] 为 CategoryFilter 组件编写测试：`tests/components/CategoryFilter.test.tsx`
- [ ] T011 [P] 为 Header 导航组件编写测试：`tests/components/Header.test.tsx`
- [ ] T012 [P] 为 HeroSection 组件编写测试：`tests/components/HeroSection.test.tsx`

### 页面测试
- [ ] T013 [P] 为首页编写集成测试：`tests/pages/index.test.tsx`
- [ ] T014 [P] 为节目页面编写集成测试：`tests/pages/episodes.test.tsx`
- [ ] T015 [P] 为关于页面编写集成测试：`tests/pages/about.test.tsx`
- [ ] T016 [P] 为 FAQ 页面编写集成测试：`tests/pages/faq.test.tsx`

### E2E 测试场景
- [ ] T017 为精选节目显示编写 E2E 测试：`tests/e2e/featured-episode.spec.ts`
- [ ] T018 为节目筛选编写 E2E 测试：`tests/e2e/category-filter.spec.ts`
- [ ] T019 为响应式设计编写 E2E 测试：`tests/e2e/responsive.spec.ts`
- [ ] T020 为导航流程编写 E2E 测试：`tests/e2e/navigation.spec.ts`

## 阶段 3.3：核心实现

### 类型定义
- [ ] T021 [P] 实现 Episode 类型和模式：`src/types/episode.ts`
- [ ] T022 [P] 实现 FAQ 和 About 类型：`src/types/content.ts`
- [ ] T023 [P] 从合约复制数据模式：`src/types/index.ts`（从 `contracts/data-schemas.ts` 导入）

### 模拟数据创建
- [ ] T024 创建模拟节目数据（20 项）：`src/data/episodes.json`
- [ ] T025 [P] 创建 FAQ 数据：`src/data/faq.json`
- [ ] T026 [P] 创建关于内容：`src/data/about.json`
- [ ] T027 [P] 创建站点配置：`src/data/site-config.json`

### 布局组件
- [ ] T028 实现带导航的根布局：`src/app/layout.tsx`
- [ ] T029 [P] 创建带移动菜单的 Header 组件：`src/components/layout/Header.tsx`
- [ ] T030 [P] 创建 Footer 组件：`src/components/layout/Footer.tsx`

### 通用组件
- [ ] T031 [P] 实现 EpisodeCard 组件：`src/components/episodes/EpisodeCard.tsx`
- [ ] T032 [P] 实现 CategoryFilter 组件：`src/components/episodes/CategoryFilter.tsx`
- [ ] T033 [P] 实现 CategoryPill 组件：`src/components/common/CategoryPill.tsx`
- [ ] T034 [P] 创建 SkeletonLoader 组件：`src/components/common/SkeletonLoader.tsx`

### 英雄区域
- [ ] T035 为精选节目实现 HeroSection：`src/components/home/HeroSection.tsx`
- [ ] T036 [P] 创建 FeaturedEpisodeCard 变体：`src/components/episodes/FeaturedEpisodeCard.tsx`

### 页面实现
- [ ] T037 实现带精选节目的首页：`src/app/page.tsx`
- [ ] T038 实现节目列表页面：`src/app/episodes/page.tsx`
- [ ] T039 [P] 实现关于页面：`src/app/about/page.tsx`
- [ ] T040 [P] 实现 FAQ 页面：`src/app/faq/page.tsx`

## 阶段 3.4：集成和功能

### 数据工具
- [ ] T041 [P] 创建数据访问工具：`src/lib/data-utils.ts`（getAllEpisodes、getFeaturedEpisode 等）
- [ ] T042 [P] 实现筛选逻辑：`src/lib/filter-utils.ts`
- [ ] T043 [P] 创建日期格式化工具：`src/lib/format-utils.ts`

### SEO 和元数据
- [ ] T044 为所有页面配置元数据：更新每个 `page.tsx` 添加 `export const metadata`
- [ ] T045 [P] 添加 Open Graph 图片：`public/og-image.jpg`
- [ ] T046 [P] 创建 robots.txt 和 sitemap：`public/robots.txt`、`public/sitemap.xml`

### 样式和响应式设计
- [ ] T047 配置全局样式和 Tailwind 主题：`src/app/globals.css`
- [ ] T048 实现移动优先响应式工具：`src/styles/responsive.css`
- [ ] T049 [P] 为流畅过渡添加 CSS 动画：`src/styles/animations.css`

### 性能优化
- [ ] T050 为缩略图配置 Next.js 图片优化
- [ ] T051 [P] 为非关键图片实现懒加载
- [ ] T052 [P] 使用 next/font 设置字体优化

## 阶段 3.5：打磨和验证

### 无障碍性
- [ ] T053 为所有组件添加 ARIA 标签和语义 HTML
- [ ] T054 实现键盘导航支持
- [ ] T055 [P] 添加跳过导航链接

### 错误处理
- [ ] T056 创建错误边界：`src/app/error.tsx`
- [ ] T057 [P] 创建 404 页面：`src/app/not-found.tsx`
- [ ] T058 [P] 添加加载状态：`src/app/loading.tsx`

### 测试和质量
- [ ] T059 运行所有单元测试并修复失败：`npm test`
- [ ] T060 使用 Playwright 运行 E2E 测试：`npm run test:e2e`
- [ ] T061 [P] 运行 Lighthouse 审计并优化达到 90+ 分数
- [ ] T062 [P] 在真实设备上验证响应式设计

### 文档
- [ ] T063 [P] 更新 README.md 添加设置说明
- [ ] T064 [P] 创建 CONTRIBUTING.md 添加开发指南
- [ ] T065 [P] 在 Storybook 中记录组件 API（可选）

## 并行执行示例

### 示例 1：T005 之后（设置完成）
```bash
# 终端 1：数据模式测试
Task agent T006 T007 T008

# 终端 2：组件测试
Task agent T009 T010 T011 T012

# 终端 3：页面测试
Task agent T013 T014 T015 T016
```

### 示例 2：T023 之后（类型准备就绪）
```bash
# 终端 1：模拟数据
Task agent T025 T026 T027

# 终端 2：组件
Task agent T029 T030 T031 T032 T033 T034

# 终端 3：工具
Task agent T041 T042 T043
```

### 示例 3：打磨阶段
```bash
# 终端 1：SEO
Task agent T045 T046

# 终端 2：样式
Task agent T049 T051 T052

# 终端 3：错误页面
Task agent T057 T058

# 终端 4：文档
Task agent T063 T064
```

## 依赖图
```
设置 (T001-T005)
    ↓
测试 (T006-T020) [可以并行运行]
    ↓
类型 (T021-T023)
    ↓
数据 + 组件 (T024-T036) [部分并行]
    ↓
页面 (T037-T040)
    ↓
集成 (T041-T052) [主要并行]
    ↓
打磨 (T053-T065) [主要并行]
```

## 成功标准
- [ ] 所有测试通过（单元、集成、E2E）
- [ ] Lighthouse 评分在所有类别中 > 90
- [ ] 响应式设计在 320px+ 屏幕上正常工作
- [ ] 所有 5 个快速开始场景已验证
- [ ] 无 TypeScript 错误
- [ ] 无 ESLint 警告
- [ ] 静态导出成功：`npm run build && npm run export`

## 预估时间
- 阶段 3.1（设置）：30 分钟
- 阶段 3.2（测试）：2 小时
- 阶段 3.3（核心）：3 小时
- 阶段 3.4（集成）：2 小时
- 阶段 3.5（打磨）：2 小时
- **总计**：约 9.5 小时（或完全并行化约 3 小时）

## 注意事项
- 标记 [P] 的任务可以并行运行，因为它们处理不同的文件
- 总是在实现功能前运行测试（TDD 方法）
- 每个阶段后提交以便回滚
- 使用 `npm run dev` 进行实时开发预览
- 使用 `npm run build && npm run export` 进行静态构建会创建 `out/` 目录

---
*从 2025-09-24 的设计文档生成*