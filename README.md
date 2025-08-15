# 南丁妈妈月子中心官网

专业的产后护理服务网站，为产后妈妈提供优质的月子护理、新生儿护理和产后康复服务。

## 🏥 项目简介

南丁妈妈月子中心是一个专业的产后护理机构，提供全面的产后恢复和新生儿护理服务。本网站是官方在线平台，提供服务介绍、在线预约等功能。

## ✨ 主要功能

- 🏠 **首页** - 机构介绍、服务特色展示
- 📋 **服务项目** - 详细的护理套餐和项目介绍
- 🏥 **环境展示** - 温馨舒适的护理环境
- 👩‍⚕️ **团队介绍** - 专业的医疗和护理团队
- 💬 **客户评价** - 真实的客户反馈和评价
- 📞 **联系我们** - 在线预约和联系信息
- 📊 **管理系统** - 预约管理和数据分析（管理员功能）

## 🛠️ 技术栈

- **前端框架**: React 18 + TypeScript
- **UI组件库**: Ant Design
- **样式方案**: Styled Components
- **路由管理**: React Router v6
- **SEO优化**: React Helmet Async
- **代码质量**: ESLint + Prettier
- **测试框架**: Jest + React Testing Library

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm >= 8.0.0

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm start
```

网站将在 `http://localhost:3000` 上运行。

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

## 📁 项目结构

```
src/
├── components/          # 通用组件
│   ├── AdminHeader.tsx     # 管理员头部
│   ├── ContactForm.tsx     # 联系表单
│   ├── Footer.tsx          # 页脚
│   ├── Navbar.tsx          # 导航栏
│   ├── SEO.tsx             # SEO优化组件
│   └── SubmissionsManager.tsx # 预约管理
├── hooks/              # 自定义Hook
│   └── useFormSubmission.ts # 表单提交管理
├── pages/              # 页面组件
│   ├── AboutPage.tsx       # 关于我们
│   ├── ContactPage.tsx     # 联系我们
│   ├── EnvironmentPage.tsx # 环境展示
│   ├── HomePage.tsx        # 首页
│   ├── ServicesPage.tsx    # 服务项目
│   ├── TeamPage.tsx        # 团队介绍
│   └── TestimonialsPage.tsx # 客户评价
├── constants/          # 常量定义
│   └── index.ts
├── App.tsx             # 主应用组件
└── index.tsx           # 入口文件
```

## 🔧 管理员功能

### 访问方式

1. 在网站右下角点击设置按钮
2. 输入管理员密码：`admin123`
3. 进入预约管理系统

### 管理功能

- 📈 **数据统计** - 预约总数、待确认、已确认、已取消统计
- 🔍 **筛选功能** - 按状态、服务、日期筛选预约记录
- 📋 **预约管理** - 查看详情、修改状态、删除记录
- 📊 **数据导出** - 导出CSV格式的预约数据
- 🔔 **实时通知** - 新预约实时提醒

## 🎨 设计特色

- **响应式设计** - 完美适配桌面端和移动端
- **现代化UI** - 采用Ant Design组件库，界面美观专业
- **用户体验** - 流畅的交互动画和友好的用户界面
- **SEO优化** - 完整的meta标签和结构化数据
- **性能优化** - 代码分割、懒加载和图片优化

## 📱 页面预览

### 首页
- 机构介绍和特色展示
- 服务项目概览
- 专业团队介绍
- 客户评价展示

### 服务项目
- 基础护理套餐
- 高级护理套餐
- VIP定制套餐
- 产后康复服务
- 新生儿护理
- 营养餐食

### 在线预约
- 智能表单验证
- 实时预约状态
- 自动生成预约编号
- 成功确认提示

## 🔐 安全特性

- 管理员密码保护
- 表单数据验证
- XSS防护
- CSRF保护

## 🚀 部署说明

### 本地部署

```bash
# 安装依赖
npm install

# 构建生产版本
npm run build

# 启动本地服务器
serve -s build
```

### 服务器部署

推荐使用以下服务进行部署：
- Vercel
- Netlify
- 阿里云OSS + CDN
- 腾讯云COS + CDN

## 📊 性能优化

- 组件懒加载
- 图片压缩和优化
- 代码分割
- 缓存策略
- SEO优化

## 🔄 持续集成

项目配置了完整的CI/CD流程：
- ESLint代码检查
- TypeScript类型检查
- 自动化测试
- 自动化部署

## 📝 开发规范

- 使用TypeScript进行类型安全开发
- 遵循ESLint代码规范
- 使用Prettier进行代码格式化
- 组件化开发模式
- 响应式设计原则

## 📞 联系方式

- **电话**: 17634116147
- **微信**: nanding-mama
- **邮箱**: info@nanding-mama.com
- **地址**: 中国太原市

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件。

## 🤝 贡献指南

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 📅 更新日志

### v1.0.0 (2024-01-01)
- 初始版本发布
- 完整的网站功能
- 管理员系统
- SEO优化
- 响应式设计

---

**南丁妈妈月子中心** - 专业的产后护理服务，为妈妈和宝宝提供最贴心的关怀。