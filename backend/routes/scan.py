from fastapi import APIRouter
from pydantic import BaseModel
from services.scan_service import scan_xss

router = APIRouter()   # ✅ THIS LINE IS CRITICAL

class ScanRequest(BaseModel):
    url: str

@router.post("/scan")
def scan(req: ScanRequest):
    return scan_xss(req.url)
