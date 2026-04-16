from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from routes import scan, crawl, report
import requests

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all (for dev)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(scan.router)
app.include_router(crawl.router)
app.include_router(report.router)

class ScanRequest(BaseModel):
    url: str

@app.post("/scan")
def scan(req: ScanRequest):
    payload = "<script>alert(1)</script>"
    test_url = f"{req.url}?q={payload}"

    try:
        res = requests.get(test_url)
        if payload in res.text:
            return {"vulnerable": True, "type": "XSS"}
        return {"vulnerable": False}
    except:
        return {"error": "failed"}
