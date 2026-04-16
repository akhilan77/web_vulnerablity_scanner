from fastapi import APIRouter
from pydantic import BaseModel
from services.crawl_service import crawl_site

router = APIRouter()

class CrawlRequest(BaseModel):
    url: str

@router.post("/crawl")
def crawl(req: CrawlRequest):
    return crawl_site(req.url)
