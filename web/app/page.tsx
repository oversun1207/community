import { Suspense } from "react";

type Health = {
  status: string;
  service: string;
};

async function getHealth(): Promise<Health | null> {
  const baseUrl = process.env.API_INTERNAL_URL ?? "http://127.0.0.1:8000";

  try {
    const res = await fetch(`${baseUrl}/api/health`, {
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });

    if (!res.ok) {
      return null;
    }

    return (await res.json()) as Health;
  } catch {
    return null;
  }
}

async function BackendStatus() {
  const health = await getHealth();

  if (!health) {
    return (
      <p className="text-sm text-red-600 dark:text-red-400">
        后端还没连上：请确认 FastAPI 已在 http://127.0.0.1:8000 启动。
      </p>
    );
  }

  return (
    <p className="text-sm text-emerald-700 dark:text-emerald-400">
      后端状态：{health.status}（{health.service}）
    </p>
  );
}

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-background px-6 py-16 text-foreground">
      <section className="w-full max-w-xl rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <h1 className="text-2xl font-semibold tracking-tight">问答社区</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          全栈骨架已经就绪：Next.js 负责页面，FastAPI 负责接口。
        </p>

        <div className="mt-6 rounded-xl bg-zinc-50 p-4 dark:bg-zinc-900">
          <Suspense
            fallback={
              <p className="text-sm text-zinc-500">正在检查后端……</p>
            }
          >
            <BackendStatus />
          </Suspense>
        </div>

        <p className="mt-4 text-xs text-zinc-500">
          下一步：接入 PostgreSQL，完成注册登录与问答功能。
        </p>
      </section>
    </main>
  );
}
