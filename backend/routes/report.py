from fastapi import APIRouter
from pydantic import BaseModel
from services.report_service import generate_report

router = APIRouter()

class ReportRequest(BaseModel):
    url: str

@router.post("/report")
def report(req: ReportRequest):
    return generate_report(req.url)
