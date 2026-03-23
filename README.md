# Mondy Blog - Vue 3 重构版

基于 Vue 3 + Vite 重构的个人技术博客，保持原 Hexo Shoka 主题风格。

## 特性

- 🎨 Vue 3 Composition API
- ⚡ Vite 极速开发体验
- 📱 响应式设计
- 🌙 暗色主题支持
- 🎯 Markdown 文章渲染

## 快速开始

### 安装依赖

```bash
cd vue3-blog
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:5173

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 项目结构

```
vue3-blog/
├── public/              # 静态资源
├── src/
│   ├── components/       # 组件
│   │   ├── Header.vue   # 页头
│   │   ├── Footer.vue   # 页脚
│   │   └── Sidebar.vue # 侧边栏
│   ├── views/           # 页面
│   │   ├── Home.vue     # 首页
│   │   ├── Archives.vue # 归档
│   │   ├── Tags.vue     # 标签
│   │   ├── Categories.vue # 分类
│   │   └── Post.vue     # 文章详情
│   ├── router/          # 路由
│   ├── data/            # 数据
│   │   └── posts.js     # 文章数据
│   ├── styles/          # 样式
│   │   ├── main.css     # 主样式
│   │   └── icons.css    # 图标样式
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
└── vite.config.js
```

## 文章数据

文章数据存储在 `src/data/posts.js` 中，可以根据需要修改或扩展。

## 自定义

### 添加新文章

在 `src/data/posts.js` 中添加新的文章对象：

```javascript
{
  slug: 'article-slug',
  title: '文章标题',
  date: '2024-01-01',
  year: '2024',
  month: '01',
  day: '01',
  cover: 'https://example.com/cover.jpg',
  excerpt: '文章摘要...',
  words: '1k',
  readingTime: '5 分钟',
  tags: ['标签1', '标签2'],
  category: '分类',
  content: `
# Markdown 内容
...
`
}
```

### 修改主题颜色

编辑 `src/styles/main.css` 中的 CSS 变量：

```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  /* ... */
}
```

## 部署

构建后的文件在 `dist` 目录，可以直接部署到 GitHub Pages、Vercel、Netlify 等平台。

```bash
npm run build
```

## 许可证

CC BY-NC-SA 4.0
