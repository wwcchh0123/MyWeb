# Data Model: 现代化播客网站

**Date**: 2025-09-24
**Feature**: 001-podcast-landing-page

## Overview
本文档定义了播客网站的核心数据模型和关系。所有数据为静态嵌入式，在构建时生成。

## Core Entities

### 1. Episode (节目)
主要实体，代表单个播客节目。

```typescript
interface Episode {
  id: number;                    // 唯一标识符
  title: string;                  // 节目标题
  description: string;            // 简短描述（最多200字）
  fullDescription?: string;       // 完整描述（详情页显示）
  duration: string;               // 时长（格式: "MM:SS" 或 "HH:MM:SS"）
  publishDate: string;            // 发布日期（ISO 8601格式）
  episodeNumber: number;          // 节目编号
  thumbnail: string;              // 缩略图URL
  coverImage?: string;            // 封面大图（详情页）
  category: Category;             // 分类
  tags?: string[];                // 标签数组
  isFeatured?: boolean;           // 是否为精选节目
  listens?: number;               // 收听次数（模拟数据）
}
```

**Validation Rules**:
- `id`: 必须唯一，正整数
- `title`: 必填，1-100字符
- `description`: 必填，10-200字符
- `duration`: 必须匹配格式 /^\d{1,2}:\d{2}(:\d{2})?$/
- `publishDate`: 必须是有效的ISO日期
- `episodeNumber`: 必须为正整数
- `thumbnail`: 必须是有效的图片路径
- `category`: 必须是预定义的类别之一

### 2. Category (分类)
节目分类枚举。

```typescript
enum Category {
  TECHNOLOGY = "技术",
  BUSINESS = "商业",
  CULTURE = "文化",
  EDUCATION = "教育",
  ENTERTAINMENT = "娱乐",
  LIFESTYLE = "生活",
  NEWS = "新闻",
  SPORTS = "体育"
}

interface CategoryInfo {
  key: Category;
  label: string;
  color: string;        // 用于UI显示的颜色
  icon?: string;        // 可选的图标类名
}
```

### 3. FAQ Item (常见问题)
FAQ页面的问答项。

```typescript
interface FAQItem {
  id: number;
  question: string;     // 问题
  answer: string;       // 答案
  category?: string;    // FAQ分类（如"一般问题"、"技术支持"等）
  order: number;        // 显示顺序
}
```

**Validation Rules**:
- `question`: 必填，5-200字符
- `answer`: 必填，10-1000字符
- `order`: 用于排序，默认按此字段升序

### 4. About Content (关于内容)
关于页面的静态内容。

```typescript
interface AboutContent {
  title: string;              // 页面标题
  subtitle?: string;          // 副标题
  description: string;        // 主要描述
  mission?: string;           // 使命陈述
  team?: TeamMember[];        // 团队成员
  stats?: PodcastStats;       // 播客统计数据
  socialLinks?: SocialLink[]; // 社交媒体链接
}

interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  photo?: string;
}

interface PodcastStats {
  totalEpisodes: number;
  totalListens: number;
  subscriberCount: number;
  yearsActive: number;
}

interface SocialLink {
  platform: string;     // "twitter", "instagram", etc.
  url: string;
  icon: string;
}
```

### 5. Site Configuration (站点配置)
全局站点配置。

```typescript
interface SiteConfig {
  siteName: string;
  siteDescription: string;
  siteUrl: string;
  siteImage: string;          // OG图片
  author: string;
  copyright: string;
  googleAnalytics?: string;    // GA ID
  theme: {
    primaryColor: string;
    secondaryColor: string;
    fontFamily: string;
  };
}
```

## Data Relationships

```mermaid
graph LR
    Episode -->|belongs to| Category
    Episode -->|has| Tags
    FAQItem -->|grouped by| FAQCategory
    AboutContent -->|contains| TeamMember
    AboutContent -->|contains| SocialLink
    SiteConfig -->|configures| AllPages
```

## State Transitions

### Episode Display States
```
1. Loading → 显示骨架屏
2. Loaded → 显示节目数据
3. Error → 显示错误提示
4. Empty → 显示空状态
```

### Filter States
```
1. No Filter → 显示所有节目
2. Category Filter → 显示特定类别
3. Search Filter → 显示搜索结果
4. Combined Filter → 类别 + 搜索
```

## Mock Data Structure

### Episodes Collection (20 items)
```typescript
const mockEpisodes: Episode[] = [
  {
    id: 1,
    title: "探索人工智能的未来",
    description: "深入讨论AI技术的发展趋势和对社会的影响...",
    duration: "45:30",
    publishDate: "2024-01-15T10:00:00Z",
    episodeNumber: 20,
    thumbnail: "/images/episodes/ep20-thumb.jpg",
    category: Category.TECHNOLOGY,
    tags: ["AI", "未来", "技术"],
    isFeatured: true,
    listens: 15420
  },
  // ... 19 more episodes
];
```

### Categories Distribution
- 技术: 5 episodes
- 商业: 3 episodes
- 文化: 3 episodes
- 教育: 3 episodes
- 娱乐: 2 episodes
- 生活: 2 episodes
- 新闻: 1 episode
- 体育: 1 episode

## Data Access Patterns

### 1. Get All Episodes
```typescript
function getAllEpisodes(): Episode[] {
  return episodes;
}
```

### 2. Get Featured Episode
```typescript
function getFeaturedEpisode(): Episode | null {
  return episodes.find(ep => ep.isFeatured) || null;
}
```

### 3. Filter by Category
```typescript
function getEpisodesByCategory(category: Category): Episode[] {
  return episodes.filter(ep => ep.category === category);
}
```

### 4. Get Recent Episodes
```typescript
function getRecentEpisodes(limit: number = 5): Episode[] {
  return episodes
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
    .slice(0, limit);
}
```

## Data Validation

### Schema Validation
使用Zod进行运行时数据验证：

```typescript
import { z } from 'zod';

const EpisodeSchema = z.object({
  id: z.number().positive(),
  title: z.string().min(1).max(100),
  description: z.string().min(10).max(200),
  duration: z.string().regex(/^\d{1,2}:\d{2}(:\d{2})?$/),
  publishDate: z.string().datetime(),
  episodeNumber: z.number().positive(),
  thumbnail: z.string().url(),
  category: z.nativeEnum(Category),
  tags: z.array(z.string()).optional(),
  isFeatured: z.boolean().optional(),
  listens: z.number().nonnegative().optional()
});

// 验证函数
function validateEpisode(data: unknown): Episode {
  return EpisodeSchema.parse(data);
}
```

## Performance Considerations

1. **Data Loading**: 所有数据在构建时静态导入
2. **Filtering**: 客户端过滤，数据量小（20条）性能影响忽略
3. **Images**: 使用Next.js Image组件自动优化
4. **Caching**: 静态数据自动缓存

## Future Extensions

1. **Pagination**: 当节目超过50个时实现分页
2. **Search**: 实现全文搜索功能
3. **Related Episodes**: 基于标签的相关推荐
4. **User Preferences**: 本地存储用户偏好设置
5. **Analytics**: 追踪用户交互数据

---
*Data Model defined: 2025-09-24*