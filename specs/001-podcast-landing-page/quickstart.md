# Quickstart: 现代化播客网站

**Branch**: `001-podcast-landing-page`
**Last Updated**: 2025-09-24

## 🚀 快速开始

### 前置要求
- Node.js 18+ 
- npm 或 yarn
- Git

### 安装步骤

```bash
# 1. 克隆仓库并切换到功能分支
git clone <repository-url>
cd MyWeb
git checkout 001-podcast-landing-page

# 2. 安装依赖
npm install

# 3. 运行开发服务器
npm run dev

# 4. 在浏览器中打开
open http://localhost:3000
```

## 📁 项目结构

```
MyWeb/
├── public/                 # 静态资源
│   └── images/            # 图片文件
├── src/
│   ├── components/        # React组件
│   ├── pages/            # Next.js页面
│   ├── data/             # 静态数据
│   ├── styles/           # 样式文件
│   └── types/            # TypeScript类型
└── specs/                # 项目文档
```

## 🧪 验证测试场景

### 场景1: 首页精选节目展示
```bash
# 步骤
1. 访问首页 http://localhost:3000
2. 查看页面顶部的精选节目区域

# 预期结果
✓ 显示一个突出的精选节目
✓ 包含标题、描述、时长、发布日期
✓ 有吸引人的视觉设计
```

### 场景2: 节目列表浏览
```bash
# 步骤
1. 点击导航栏的"节目"链接
2. 访问 http://localhost:3000/episodes

# 预期结果
✓ 显示20个模拟播客节目
✓ 每个节目显示为卡片格式
✓ 包含缩略图、标题、描述等信息
```

### 场景3: 类别筛选功能
```bash
# 步骤
1. 在节目页面查看类别筛选器
2. 点击不同的类别标签

# 预期结果
✓ 显示所有可用类别
✓ 点击类别后只显示该类别的节目
✓ 可以清除筛选查看全部
```

### 场景4: 响应式设计验证
```bash
# 步骤
1. 在桌面浏览器打开网站
2. 调整浏览器窗口大小
3. 使用开发者工具模拟移动设备

# 预期结果
✓ 320px宽度正常显示
✓ 平板尺寸布局自适应
✓ 触摸目标至少44x44px
✓ 导航菜单响应式切换
```

### 场景5: 页面导航
```bash
# 步骤
1. 测试所有导航链接
   - 首页
   - 节目
   - 关于
   - FAQ

# 预期结果
✓ 所有链接正常工作
✓ 页面切换流畅
✓ URL正确更新
✓ 当前页面在导航中高亮
```

## 🔧 常用命令

```bash
# 开发
npm run dev           # 启动开发服务器

# 构建
npm run build         # 构建生产版本
npm run export        # 导出静态站点

# 测试
npm test              # 运行单元测试
npm run test:e2e      # 运行端到端测试

# 代码质量
npm run lint          # 运行ESLint
npm run type-check    # TypeScript类型检查

# 性能测试
npm run lighthouse    # 运行Lighthouse测试
```

## 📊 性能基准

运行性能测试确保满足要求：

```bash
# 运行Lighthouse CLI测试
npx lighthouse http://localhost:3000 --view

# 预期分数
Performance: > 90
Accessibility: > 90
Best Practices: > 90
SEO: > 90
```

## 🐛 常见问题

### 1. 端口已被占用
```bash
# 错误: Port 3000 is already in use
# 解决: 使用不同端口
PORT=3001 npm run dev
```

### 2. 依赖安装失败
```bash
# 清理缓存并重新安装
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### 3. 图片加载失败
```bash
# 确保public/images目录存在
mkdir -p public/images
# 添加测试图片或使用占位符服务
```

## 📝 数据结构示例

### Episode数据格式
```typescript
{
  id: 1,
  title: "探索人工智能的未来",
  description: "深入讨论AI技术的发展趋势...",
  duration: "45:30",
  publishDate: "2024-01-15T10:00:00Z",
  episodeNumber: 20,
  thumbnail: "/images/ep20-thumb.jpg",
  category: "技术",
  isFeatured: true
}
```

### FAQ数据格式
```typescript
{
  id: 1,
  question: "如何订阅播客？",
  answer: "您可以通过RSS订阅或在各大播客平台搜索...",
  order: 1
}
```

## 🚢 部署指南

### 静态部署到Vercel
```bash
# 1. 构建静态文件
npm run build
npm run export

# 2. 部署到Vercel
npx vercel --prod
```

### 部署到GitHub Pages
```bash
# 1. 构建并导出
npm run build && npm run export

# 2. 部署到gh-pages分支
npx gh-pages -d out
```

## ✅ 验收清单

- [ ] 首页正确显示精选节目
- [ ] 节目页面显示20个节目
- [ ] 类别筛选功能正常
- [ ] 所有页面响应式布局正确
- [ ] 导航功能正常
- [ ] 移动端体验流畅
- [ ] Lighthouse评分达标
- [ ] 无JavaScript错误
- [ ] 图片加载正常
- [ ] 页面加载时间 < 2秒

## 📞 获取帮助

如有问题，请查看：
1. 项目文档: `/specs/001-podcast-landing-page/`
2. 数据模型: `data-model.md`
3. 技术决策: `research.md`

---
*Happy Coding! 🎙️*