# 太原南丁妈妈月子中心官方网站

## 项目简介

这是一个为太原南丁妈妈月子中心开发的现代化官方网站，采用React + TypeScript构建，提供专业的月子中心服务展示和在线咨询功能。

## 功能特色

- 🏠 **首页** - 展示月子中心的核心服务和特色
- 📋 **关于我们** - 介绍月子中心的背景和理念
- 🎯 **服务项目** - 详细展示各种护理套餐和价格
- 🏨 **环境展示** - 展示月子中心的实际环境照片
- 👥 **专家团队** - 介绍专业的医疗和护理团队
- 📝 **在线咨询** - 便捷的联系表单和预约功能
- 📱 **响应式设计** - 完美适配PC、平板和手机

## 技术栈

### 前端
- **React 18** - 现代化的前端框架
- **TypeScript** - 类型安全的JavaScript
- **Ant Design** - 企业级UI组件库
- **Styled Components** - CSS-in-JS样式解决方案
- **React Router** - 路由管理
- **Redux Toolkit** - 状态管理

### 开发工具
- **Create React App** - React应用开发工具
- **ESLint + Prettier** - 代码质量检查和格式化
- **React Testing Library** - 测试工具

## 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm start
```

访问 [http://localhost:3000](http://localhost:3000) 查看网站。

### 构建生产版本
```bash
npm run build
```

### 运行测试
```bash
npm test
```

### 代码格式化
```bash
npm run format
```

### 代码检查
```bash
npm run lint
```

## 项目结构

```
src/
├── components/          # 可复用组件
│   ├── Navbar.tsx      # 导航栏组件
│   ├── Footer.tsx      # 页脚组件
│   ├── ContactForm.tsx # 联系表单组件
│   ├── ImageGallery.tsx # 图片画廊组件
│   └── TestimonialCard.tsx # 客户评价卡片
├── pages/              # 页面组件
│   ├── HomePage.tsx    # 首页
│   ├── AboutPage.tsx   # 关于我们页面
│   ├── ServicesPage.tsx # 服务项目页面
│   ├── EnvironmentPage.tsx # 环境展示页面
│   └── TeamPage.tsx    # 专家团队页面
├── types/              # TypeScript类型定义
│   └── index.ts
├── utils/              # 工具函数
│   └── index.ts
├── constants/          # 常量定义
│   └── index.ts
├── assets/             # 静态资源
├── App.tsx             # 应用主组件
└── index.tsx           # 应用入口
```

## 核心功能

### 1. 导航系统
- 响应式导航栏，支持移动端菜单
- 粘性导航，方便用户随时访问
- 集成联系方式显示

### 2. 内容展示
- 英雄区域展示品牌形象
- 服务特色卡片式展示
- 环境图片轮播展示
- 团队成员详细介绍

### 3. 在线咨询
- 完整的联系表单
- 表单验证功能
- 预约时间选择
- 服务项目选择

### 4. 响应式设计
- 移动优先的设计理念
- 完美适配各种设备
- 触摸友好的交互设计

## 联系信息

- **电话**: 17634116147
- **微信**: zhengshasha900708
- **邮箱**: contact@nanding.com
- **地址**: 山西省太原市小店区南中环街200号
- **工作时间**: 周一至周日 9:00-18:00

## 部署说明

### 静态部署
项目构建后可以部署到任何静态网站托管服务：

1. 构建项目：`npm run build`
2. 将 `build` 文件夹内容部署到服务器

### 推荐的部署平台
- **Vercel** - 推荐的React应用部署平台
- **Netlify** - 另一个优秀的静态网站托管服务
- **GitHub Pages** - 免费的静态网站托管

## 开发指南

### 添加新页面
1. 在 `src/pages/` 目录下创建新的页面组件
2. 在 `src/App.tsx` 中添加路由配置
3. 在 `src/components/Navbar.tsx` 中添加导航链接

### 修改样式
- 使用 Styled Components 进行样式开发
- 遵循现有的样式规范
- 保持响应式设计

### 添加新组件
- 在 `src/components/` 目录下创建可复用组件
- 遵循组件化开发原则
- 提供清晰的Props接口

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 许可证

MIT License

## 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 发起 Pull Request

## 支持

如有问题或建议，请联系开发团队或通过网站上的联系方式与我们取得联系。