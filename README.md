# 问答社区（qa-community）

基于《零到全栈》课程技术栈的个人问答社区项目。

当前进度：**全栈骨架已就绪**（Next.js 页面 + FastAPI 健康检查）。

## 目录结构

```
qa-community/
├─ web/                 # Next.js 16（App Router + TypeScript + Tailwind）
│  ├─ app/page.tsx      # 首页，服务端请求后端健康检查
│  └─ .env.example      # API_INTERNAL_URL 示例
├─ api/                 # FastAPI
│  ├─ main.py           # GET /api/health
│  ├─ requirements.txt
│  └─ .venv/            # 本地虚拟环境（不进 Git）
└─ README.md
```

## 本地启动

需要两个终端。

### 1. 启动后端（FastAPI）

```powershell
cd H:\全栈学习\qa-community\api
.\.venv\Scripts\python.exe -m uvicorn main:app --reload --port 8000
```

- 接口：http://127.0.0.1:8000/api/health
- 文档：http://127.0.0.1:8000/docs

首次拉取仓库后需要先准备环境：

```powershell
cd H:\全栈学习\qa-community\api
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

### 2. 启动前端（Next.js）

```powershell
cd H:\全栈学习\qa-community\web
npm.cmd run dev
```

浏览器打开 http://localhost:3000 。页面显示 **后端状态：ok（qa-api）** 即连通成功。

> Windows PowerShell 如果提示禁止运行 `npm.ps1`，用 `npm.cmd run dev` 即可。

## 环境变量

| 位置 | 变量 | 说明 |
| --- | --- | --- |
| `web/.env.local` | `API_INTERNAL_URL` | Next.js 服务器端访问 FastAPI 的地址，默认 `http://127.0.0.1:8000` |

需要时把 `web/.env.example` 复制为 `web/.env.local` 再修改。

## 下一步

1. 安装 PostgreSQL，接入 SQLAlchemy + Alembic
2. 注册/登录（Cookie 会话）
3. 提问、回答
4. 点赞、收藏
5. 部署到云服务器（Nginx + systemd + Certbot + GitHub Actions）
