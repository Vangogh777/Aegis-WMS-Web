# Aegis-WMS-Web

神盾仓储管理系统 - 前端项目

## 项目简介

Aegis-WMS-Web 是一个基于 Vue 3 + TypeScript + Vite 构建的仓储管理系统前端应用，专为粮库仓储管理设计，提供完整的库存管理、粮情检测、仓储作业等功能模块。

## 技术栈

- **框架**: Vue 3.5 + TypeScript 5.9
- **构建工具**: Vite 8.0
- **UI 组件库**: Element Plus 2.13
- **状态管理**: Pinia 3.0
- **路由**: Vue Router 4.6
- **HTTP 客户端**: Axios 1.14
- **图表库**: ECharts 6.0
- **日期处理**: Day.js 1.11
- **样式**: Sass

## 功能模块

### 1. 首页仪表盘
- 数据概览与可视化展示

### 2. 基础主数据
- **库区管理**: 仓库区域信息管理
- **仓房管理**: 仓房信息维护
- **货位管理**: 存储货位配置

### 3. 库存管理
- **库存查询**: 实时库存数据查询
- **入库管理**: 粮食入库登记与管理
- **出库管理**: 粮食出库流程管理

### 4. 粮情检测
- **粮情记录**: 温湿度等粮情数据记录
- **报警管理**: 异常情况报警处理

### 5. 仓储作业
- **作业方案**: 通风、熏蒸等作业方案管理
- **作业记录**: 作业执行记录追踪

### 6. 数据报表
- 统计报表与数据分析

## 项目结构

```
aegis-wms-web/
├── public/                 # 静态资源
├── src/
│   ├── api/               # API 接口封装
│   ├── assets/            # 资源文件
│   ├── components/        # 公共组件
│   │   └── layout/        # 布局组件
│   ├── router/            # 路由配置
│   ├── store/             # Pinia 状态管理
│   ├── styles/            # 全局样式
│   ├── types/             # TypeScript 类型定义
│   ├── utils/             # 工具函数
│   ├── views/             # 页面视图
│   │   ├── dashboard/     # 首页
│   │   ├── masterdata/    # 基础主数据
│   │   ├── inventory/     # 库存管理
│   │   ├── graincondition/# 粮情检测
│   │   ├── operation/     # 仓储作业
│   │   └── report/        # 数据报表
│   ├── App.vue            # 根组件
│   └── main.ts            # 入口文件
├── index.html             # HTML 模板
├── package.json           # 项目配置
├── tsconfig.json          # TypeScript 配置
└── vite.config.ts         # Vite 配置
```

## 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm >= 9.0.0

### 安装依赖

```bash
npm install
```

### 开发运行

```bash
npm run dev
```

项目将在 http://localhost:3000 启动

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 后端接口配置

项目默认代理 `/api` 请求到 `http://localhost:8080`，可在 `vite.config.ts` 中修改代理配置：

```typescript
server: {
  port: 3000,
  proxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true
    }
  }
}
```

## 特性

- 响应式布局设计
- 基于 JWT 的用户认证
- 路由权限守卫
- Axios 请求/响应拦截器封装
- 统一的错误处理机制
- TypeScript 类型安全

## 开发规范

- 使用 `<script setup>` 语法编写 Vue 组件
- 遵循 TypeScript 严格模式
- 组件命名采用 PascalCase
- 文件命名采用 kebab-case

## License

MIT