from services.crawl_service import crawl_site
from services.scan_service import scan_xss

def generate_report(url: str):
    crawl_data = crawl_site(url)

    if "links" not in crawl_data:
        return {
            "error": "crawl failed",
            "details": crawl_data
        }

    results = []

    for link in crawl_data["links"]:
        scan_result = scan_xss(link)
        results.append({
            "url": link,
            "scan": scan_result
        })

    return {
        "total": len(results),
        "results": results
    }
