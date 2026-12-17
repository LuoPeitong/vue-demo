# 前端配置

前端使用 Vite 的配置加载机制，配置叠加顺序为：

1. `.env`：所有环境共用的配置，提交 Git。
2. 当前环境的 `.env.<mode>.local`：覆盖通用配置，不提交 Git。

环境、脚本和配置文件对应关系：

| 环境 | Vite mode     | 命令                                      | 实际配置文件             |
| ---- | ------------- | ----------------------------------------- | ------------------------ |
| 本地 | `development` | `npm run dev`                             | `.env.development.local` |
| 测试 | `test`        | `npm run build:test`、`npm run test:unit` | `.env.test.local`        |
| 生产 | `production`  | `npm run build`                           | `.env.production.local`  |

CI 中的 Playwright 会先执行测试模式构建，再使用 `preview:test` 启动服务。

## 首次运行

环境文件模板已经提交。新克隆仓库后，在 `front end` 目录执行：

```powershell
Copy-Item .env.example .env.development.local
npm install
npm run dev
```

然后根据实际地址修改 `.env.development.local`。测试和生产配置分别复制为 `.env.test.local`、`.env.production.local`。

这些 `.local` 文件已加入 `.gitignore`；`.env` 和 `.env.example` 应当提交。Vite 会把 `VITE_*` 参数打包到浏览器代码中，因此只能放公开配置，不能放密码、私钥、数据库连接密码或其他秘密。

## 配置校验

`vite.config.js` 会在启动、构建和测试前检查必需参数，缺失时会直接报错。浏览器运行时由 `src/config/runtime.js` 提供统一的只读配置对象，业务代码应从这里读取前端参数，不直接散落读取 `import.meta.env`。

## 常用命令

```powershell
# 本地开发
npm run dev

# 测试环境构建
npm run build:test

# 生产环境构建
npm run build

# 单元测试（test mode）
npm run test:unit -- --run

# 端到端测试
npm run test:e2e
```

首次运行 Playwright 前安装浏览器：

```powershell
npx playwright install
```
