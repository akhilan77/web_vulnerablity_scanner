import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse


def request(url):
    try:
        response = requests.get(url, timeout=5)
        return response.text
    except:
        return ""


def extract_links(html, base_url):
    soup = BeautifulSoup(html, "html.parser")
    links = []

    for a in soup.find_all("a", href=True):
        full_url = urljoin(base_url, a["href"])
        links.append(full_url)

    return links


def same_domain(link, base_domain):
    return urlparse(link).netloc == base_domain


def crawl(url, depth=2):
    visited = set()
    to_visit = [url]
    base_domain = urlparse(url).netloc

    while to_visit and depth > 0:
        current = to_visit.pop()

        if current in visited:
            continue

        html = request(current)
        links = extract_links(html, current)

        for link in links:
            if same_domain(link, base_domain):
                to_visit.append(link)

        visited.add(current)
        depth -= 1

    return visited


# run it
result = crawl("https://huemn.in", depth=7)

for page in result:
    print(page)
