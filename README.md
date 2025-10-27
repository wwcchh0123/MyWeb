# MyWeb - 现代化播客网站

<div align="center">
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
</div>

## 📖 项目简介

MyWeb 是一个现代化的播客网站，采用 Next.js 14+ 和 React 18 构建，提供丝滑的用户体验和引人注目的视觉设计。网站包含首页、节目页面、关于页面和 FAQ 页面，展示 20 个精心设计的模拟播客节目。

### ✨ 主要特性

- 🎯 **精选节目展示** - 首页突出显示特色播客节目
- 📱 **响应式设计** - 完美适配桌面、平板和移动设备
- 🔍 **智能筛选** - 按类别筛选播客节目
- 🎨 **现代化 UI** - 使用 Tailwind CSS 打造的精美界面
- ⚡ **极致性能** - Next.js 静态生成，加载速度飞快
- 🌙 **丝滑交互** - 流畅的动画和过渡效果

## 🚀 快速开始

### 前置要求

- Node.js 18+
- npm 或 yarn
- Git

### 安装步骤

```bash
# 1. 克隆仓库
git clone https://github.com/wwcchh0123/MyWeb.git
cd MyWeb

# 2. 切换到主要功能分支
git checkout 001-podcast-landing-page

# 3. 安装依赖
npm install

# 4. 启动开发服务器
npm run dev

# 5. 在浏览器中访问
open http://localhost:3000
```

## 📁 项目结构

```
MyWeb/
├── public/                 # 静态资源
│   └── images/            # 图片文件
├── src/
│   ├── components/        # React 组件
│   ├── pages/            # Next.js 页面
│   ├── data/             # 静态数据和模拟数据
│   ├── styles/           # 样式文件
│   └── types/            # TypeScript 类型定义
├── specs/                # 项目文档
│   └── 001-podcast-landing-page/
├── backend/              # 后端代码（未来扩展）
├── frontend/             # 前端代码（未来扩展）
├── tests/                # 测试文件
└── CLAUDE.md            # 项目开发指南
```

## 🛠️ 可用命令

```bash
# 开发
npm run dev           # 启动开发服务器 (http://localhost:3000)

# 构建
npm run build         # 构建生产版本
npm run export        # 导出静态站点

# 测试
npm test              # 运行单元测试
npm run test:e2e      # 运行端到端测试

# 代码质量
npm run lint          # 运行 ESLint 代码检查
npm run type-check    # TypeScript 类型检查

# 性能测试
npm run lighthouse    # 运行 Lighthouse 性能测试
```

## 📊 页面功能

### 🏠 首页 (/)
- 展示精选播客节目
- 引人注目的英雄区域设计
- 最新节目快速预览
- 现代化的导航系统

### 🎙️ 节目页面 (/episodes)
- 展示所有 20 个播客节目
- 按类别筛选功能
- 节目卡片式布局
- 响应式网格系统

### ℹ️ 关于页面 (/about)
- 播客介绍和使命
- 团队成员展示
- 播客统计数据
- 社交媒体链接

### ❓ FAQ 页面 (/faq)
- 常见问题解答
- 分类展示
- 可展开的问答格式

## 🎨 技术栈

### 前端技术
- **Next.js 14+** - React 全栈框架
- **React 18** - 用户界面库
- **TypeScript 5.x** - 类型安全的 JavaScript
- **Tailwind CSS** - 实用程序优先的 CSS 框架

### 开发工具
- **ESLint** - 代码质量检查
- **Prettier** - 代码格式化
- **Lighthouse** - 性能监测

## 📱 响应式设计

| 设备类型 | 屏幕宽度 | 布局特点 |
|---------|---------|---------|
| 移动设备 | < 768px | 单列布局，汉堡菜单 |
| 平板设备 | 768px - 1024px | 两列网格，适配触摸 |
| 桌面设备 | > 1024px | 多列布局，悬停效果 |

## 🎯 性能基准

- **Performance**: > 90
- **Accessibility**: > 90
- **Best Practices**: > 90
- **SEO**: > 90

## 📊 数据模型

### Episode (播客节目)
```typescript
interface Episode {
  id: number;
  title: string;
  description: string;
  duration: string;
  publishDate: string;
  episodeNumber: number;
  thumbnail: string;
  category: Category;
  tags?: string[];
  isFeatured?: boolean;
  listens?: number;
}
```

### 支持的类别
- 🔧 技术 (5 个节目)
- 💼 商业 (3 个节目)
- 🎭 文化 (3 个节目)
- 📚 教育 (3 个节目)
- 🎬 娱乐 (2 个节目)
- 🏠 生活 (2 个节目)
- 📰 新闻 (1 个节目)
- ⚽ 体育 (1 个节目)

## 🚢 部署

### Vercel 部署
```bash
npm run build
npm run export
npx vercel --prod
```

### GitHub Pages 部署
```bash
npm run build && npm run export
npx gh-pages -d out
```

## 🧪 测试指南

### 功能测试场景

1. **首页精选节目展示**
   - 访问首页查看精选节目
   - 验证标题、描述、时长等信息

2. **节目列表浏览**
   - 导航到节目页面
   - 验证 20 个节目正确显示

3. **类别筛选功能**
   - 测试各类别筛选器
   - 验证筛选结果准确性

4. **响应式布局**
   - 测试不同屏幕尺寸
   - 验证移动端适配

## 🤝 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/新功能`)
3. 提交更改 (`git commit -m 'Add: 新功能'`)
4. 推送到分支 (`git push origin feature/新功能`)
5. 创建 Pull Request

## 📋 开发规范

- 遵循 TypeScript 严格模式
- 使用 ESLint 和 Prettier 保持代码风格一致
- 组件使用函数式写法和 Hooks
- CSS 优先使用 Tailwind CSS 类名
- 提交信息遵循约定式提交规范

## 🔧 故障排除

### 常见问题

1. **端口被占用**
   ```bash
   PORT=3001 npm run dev
   ```

2. **依赖安装失败**
   ```bash
   rm -rf node_modules package-lock.json
   npm cache clean --force
   npm install
   ```

3. **图片加载失败**
   ```bash
   mkdir -p public/images
   ```

## 📞 获取帮助

- 📖 [项目文档](./specs/001-podcast-landing-page/)
- 🔗 [数据模型说明](./specs/001-podcast-landing-page/data-model.md)
- ⚡ [快速开始指南](./specs/001-podcast-landing-page/quickstart.md)

## 📄 许可证

本项目采用 MIT 许可证。查看 [LICENSE](LICENSE) 文件了解详情。

## 🌟 致谢

感谢所有为这个项目做出贡献的开发者！

---

<div align="center">
  <p>使用 ❤️ 和 TypeScript 构建</p>
  <p>© 2024 MyWeb. All rights reserved.</p>
</div>