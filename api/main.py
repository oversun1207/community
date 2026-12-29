from fastapi import FastAPI

app = FastAPI(title="QA Community API")


@app.get("/api/health")
def health() -> dict[str, str]:
    """供前端做连通性检查的接口。"""
    return {"status": "ok", "service": "qa-api"}
