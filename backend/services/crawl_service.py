import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin

def crawl_site(url: str):
    try:
        headers = {
            "User-Agent": "Mozilla/5.0"
        }

        res = requests.get(url, headers=headers, timeout=5)

        soup = BeautifulSoup(res.text, "html.parser")

        links = set()

        for a in soup.find_all("a", href=True):
            full_url = urljoin(url, a["href"])
            links.add(full_url)

        return {"links": list(links)}

    except Exception as e:
        return {"error": str(e)}
