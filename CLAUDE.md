# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# important-instruction-reminders
Do what has been asked; nothing more, nothing less.
NEVER create files unless they're absolutely necessary for achieving your goal.
ALWAYS prefer editing an existing file to creating a new one.
NEVER proactively create documentation files (*.md) or README files. Only create documentation files if explicitly requested by the User.

## Project Structure

This is a full-stack Vue 3 + TypeScript device management application with a Node.js backend. The frontend uses Vite as the build tool, and the backend uses Express.js:

```
vuevue/
├── frontend/                 # Vue.js前端应用
│   ├── src/
│   │   ├── components/      # 可复用Vue组件
│   │   │   ├── icons/       # Element Plus图标组件
│   │   │   └── __tests__/   # 组件单元测试
│   │   ├── views/           # 页面级组件
│   │   │   ├── HomeView.vue
│   │   │   ├── DashboardView.vue    # 设备管理主页面
│   │   │   ├── LoginView.vue       # 用户登录
│   │   │   ├── RegisterView.vue    # 用户注册
│   │   │   ├── ProfileView.vue     # 用户资料管理
│   │   │   ├── SettingsView.vue    # 应用设置
│   │   │   └── AboutView.vue
│   │   ├── stores/          # Pinia状态管理
│   │   │   ├── auth.ts      # 认证状态存储（使用真实API）
│   │   │   └── counter.ts   # 计数器示例存储
│   │   ├── router/          # Vue Router路由配置
│   │   ├── assets/          # 静态资源和CSS
│   │   └── main.ts          # 应用程序入口点
│   ├── public/              # 公共静态文件
│   ├── package.json         # 前端依赖和脚本
│   └── .vscode/             # VS Code配置
├── backend/                 # Node.js后端API
│   ├── src/
│   │   ├── config/          # 配置文件
│   │   │   └── database.js  # MySQL数据库连接配置
│   │   ├── routes/          # API路由
│   │   │   ├── auth.js      # 用户认证API
│   │   │   └── devices.js   # 设备管理API
│   │   └── app.js           # Express应用程序入口
│   ├── .env                 # 环境变量配置
│   └── package.json         # 后端依赖和脚本
├── old/                     # 历史数据库文件
│   └── sql/                 # 数据库SQL文件
└── CLAUDE.md                # 项目文档
```

## Development Commands

### 前端开发命令

**IMPORTANT**: 前端命令必须在 `frontend/` 目录下运行:

- **Development server**: `pnpm dev` - Starts Vite dev server (port may vary, typically 5173/5174)
- **Build**: `pnpm build` - Type-checks and builds for production
- **Build only**: `pnpm build-only` - Builds without type checking
- **Type checking**: `pnpm type-check` - Runs vue-tsc type checker
- **Testing**: `pnpm test:unit` - Runs Vitest unit tests
- **Linting**: `pnpm lint` - Runs ESLint with auto-fix
- **Formatting**: `pnpm format` - Runs Prettier on src/ directory
- **Preview**: `pnpm preview` - Preview production build locally

## Architecture Overview

### 前端技术栈
- **框架**: Vue 3.5.x with Composition API and `<script setup>` syntax
- **语言**: TypeScript with strict mode enabled
- **构建工具**: Vite 7.x with hot module replacement (HMR)
- **UI库**: Element Plus 2.x with full icon library integration
- **状态管理**: Pinia 3.x with setup stores pattern
- **路由**: Vue Router 4.x with lazy-loaded views and route guards
- **测试**: Vitest 3.x with jsdom environment
- **包管理器**: pnpm (specified in package.json engines)
- **Node版本**: Requires Node.js ^20.19.0 or >=22.12.0

### 后端技术栈
- **框架**: Express.js 5.x with RESTful API design
- **语言**: Node.js (JavaScript ES6+)
- **数据库**: MySQL 8.x with mysql2 connection pool
- **认证**: JWT (JSON Web Tokens) + bcrypt password hashing
- **安全**: helmet, cors, compression middleware
- **日志**: morgan HTTP request logger
- **环境管理**: dotenv for configuration
- **开发工具**: nodemon for auto-restart

### 后端开发命令

**IMPORTANT**: 后端命令必须在 `backend/` 目录下运行:

- **开发服务器**: `npm run dev` - 使用nodemon启动开发服务器 (port 3000)
- **生产服务器**: `npm start` - 启动生产服务器
- **测试**: `npm test` - 运行测试 (待实现)

### Key Configuration Files
- **vite.config.ts**: Vite configuration with Vue plugins, JSX support, and @ alias to src/
- **vitest.config.ts**: Testing configuration merging Vite config with jsdom environment
- **eslint.config.ts**: Flat ESLint config with Vue 3 + TypeScript rules and Vitest plugin
- **tsconfig.json**: TypeScript configuration with multiple project references
- **.prettierrc.json**: Code formatting (no semicolons, single quotes, 100 char line width)
- **.vscode/settings.json**: VS Code configuration with file nesting, format on save, and auto-fix on save

### Application Structure
- **main.ts**: Bootstraps Vue app with Pinia, Vue Router, Element Plus, and authentication
- **router/index.ts**: Defines routes with lazy loading and authentication guards
- **stores/auth.ts**: Complete authentication system with mock API, localStorage persistence
- **views/DashboardView.vue**: Main device management interface with real-time monitoring
- **components/icons/**: Auto-registered Element Plus icons for global use

### 认证系统
- 真实JWT认证替代Mock认证
- bcrypt密码加密存储
- MySQL用户表存储用户信息
- localStorage持久化token存储
- 受保护路由的路由守卫 (profile, settings)
- 用户资料管理和头像上传
- 密码修改功能

### 设备管理功能
- 实时设备监控仪表板
- 设备状态跟踪 (在线、离线)
- 资源监控 (CPU、内存、磁盘、温度)
- 高级搜索和过滤功能
- 设备CRUD操作，带确认对话框
- 响应式网格布局的设备卡片

### API接口说明

#### 认证相关 `/api/auth`
- `POST /register` - 用户注册
- `POST /login` - 用户登录
- `GET /profile` - 获取用户信息 (需要token)
- `PUT /profile` - 更新用户信息 (需要token)
- `PUT /change-password` - 修改密码 (需要token)

#### 设备管理 `/api/devices`
- `GET /` - 获取设备列表 (支持分页、搜索、状态过滤)
- `GET /:id` - 获取单个设备详情
- `POST /` - 创建新设备
- `PUT /:id` - 更新设备信息
- `DELETE /:id` - 删除设备
- `GET /stats/summary` - 获取设备统计信息
- `POST /:id/heartbeat` - 更新设备心跳和监控数据

### Development Notes
- Uses Vue 3 Composition API with `<script setup>` syntax throughout
- TypeScript strict mode enabled with proper type definitions
- Element Plus components and icons registered globally
- Vue DevTools integration enabled in development
- Scoped CSS styling with responsive design
- Hot module replacement (HMR) configured
- File nesting enabled in VS Code for better organization

### 常见问题
- 确保Vue组件有正确的 `<template>` 和 `<script setup>` 部分
- Element Plus图标从@element-plus/icons-vue自动全局注册
- 所有文件路径使用@别名访问src/目录
- 前端已集成真实后端API，替换了Mock认证
- 设备数据通过后端API从MySQL数据库获取
- 确保后端服务器运行在3000端口，前端开发服务器运行在5173端口
- 数据库连接需要正确配置.env文件中的数据库参数

### Code Style and Standards
- **Component naming**: Use PascalCase for Vue components
- **Variable naming**: Use camelCase for variables and functions
- **File naming**: Use PascalCase for components, camelCase for utilities
- **Imports**: Organize imports with proper grouping and sorting
- **TypeScript**: Use strict type definitions and interfaces
- **CSS**: Use scoped styles with BEM-like naming conventions

### Testing Guidelines
- Unit tests located in `src/components/__tests__/` directory
- Use Vitest with jsdom environment for component testing
- Follow Vue Test Utils practices for component mounting and testing
- Mock external dependencies and API calls in tests

### 构建和部署

#### 前端构建
- 生产构建文件生成在 `frontend/dist/` 目录
- 构建前强制执行类型检查
- ESLint和Prettier集成到构建流程
- 环境变量通过Vite的import.meta.env处理

#### 后端部署
- 生产环境需要配置正确的.env文件
- MySQL数据库需要运行并创建相应的数据表
- 建议使用PM2或类似工具管理Node.js进程
- nginx反向代理配置API路由

### 数据库设置
- 使用老系统的数据库结构 (参考 `old/sql/` 目录)
- 主要数据表: devices (设备), users (用户)
- 字段映射已与前端保持一致
- 建议使用Docker运行MySQL数据库实例

## 中文支持规则 (Chinese Language Support)

### 应用语言特性 (Application Language Features)
- 应用界面完全中文化，提供本土化用户体验
- 所有用户界面文本、提示信息、错误消息均使用中文
- 设备管理术语采用中文行业标准
- 表单验证和操作反馈使用中文提示
- 后端API返回中文错误信息和提示消息

### 中文开发规范 (Chinese Development Standards)
- **代码注释**: 重要业务逻辑使用中文注释说明
- **组件命名**: 组件名称使用英文 PascalCase，但显示文本为中文
- **变量命名**: 变量和函数使用英文 camelCase，避免拼音命名
- **文件命名**: 文件和目录使用英文命名，保持代码国际化
- **API 设计**: API 接口使用英文，但响应数据和错误信息支持中文
- **数据库设计**: 字段名使用英文，但注释和说明使用中文

### 中文字符处理 (Chinese Character Handling)
- UTF-8 编码确保中文字符正确显示和处理
- MySQL数据库使用utf8mb4字符集支持中文存储
- 表单验证考虑中文字符长度和输入法特性
- 搜索功能支持中文关键词和模糊匹配
- 文件上传功能支持中文文件名
- API接口支持中文参数和响应数据

### Element Plus 中文本土化 (Element Plus Chinese Localization)
- 组件库默认配置为中文语言环境
- 日期选择器、时间选择器自动适配中文格式
- 表格组件、分页组件使用中文文案
- 消息提示、确认对话框使用中文文本
- 表单验证错误信息本地化为中文

### 设计系统统一性 (Design System Consistency)
- **色彩系统**: 统一使用蓝色主题 (#1280ed 作为主色调)
- **响应式设计**: 使用 Element Plus 栅格系统确保移动端适配
- **图标系统**: 统一使用 Element Plus 图标库，保持视觉一致性
- **交互体验**: 添加悬停效果、阴影和过渡动画提升用户体验
- **布局规范**: 使用统一的间距、圆角和字体大小

### 性能优化建议 (Performance Optimization)
- 前端路由懒加载减少初始包大小
- 组件按需导入避免不必要的代码
- 图片资源优化和懒加载
- 虚拟滚动处理大量设备列表
- 前端缓存策略优化用户体验
- 后端数据库查询优化和索引设计
- API响应压缩和缓存控制
- 数据库连接池管理

## Docker 数据库配置 (Docker Database Configuration)

### 数据库环境说明 (Database Environment)
- **数据库部署方式**: 使用 Docker 容器部署数据库
- **容器管理**: 数据库运行在 Docker 容器中，与应用程序分离部署
- **开发环境**: 本地开发时需要启动 Docker 数据库容器
- **数据持久化**: 数据库数据通过 Docker volume 实现持久化存储

### Docker 数据库操作规则 (Docker Database Rules)
- **启动数据库**: 在开发前必须先启动 Docker 数据库容器
- **容器状态检查**: 开发时需要确认数据库容器正在运行
- **连接配置**: 应用程序通过 Docker 网络或端口映射连接数据库
- **数据备份**: 重要数据变更前应备份 Docker volume 数据
- **环境变量**: 数据库连接参数通过环境变量配置，不要硬编码

### 开发工作流程 (Development Workflow)
1. **启动数据库容器**: `docker-compose up -d db` 或相应的 Docker 命令
2. **检查容器状态**: `docker ps` 确认数据库容器运行正常
3. **启动前端开发服务**: `cd frontend && pnpm dev`
4. **开发完成后**: 可选择保持数据库容器运行或停止

### 重要提醒 (Important Notes)
- **Docker 依赖**: 本项目的数据库依赖 Docker 环境，请确保已安装 Docker
- **容器管理**: 数据库相关的增删改查操作需要数据库容器运行
- **端口冲突**: 注意 Docker 数据库端口映射，避免与本地服务冲突
- **数据同步**: 团队开发时注意数据库结构变更的同步