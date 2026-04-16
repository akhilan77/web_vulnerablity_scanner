import requests

def scan_xss(url: str):
    payload = "<script>alert(1)</script>"
    test_url = f"{url}?q={payload}"

    try:
        res = requests.get(test_url, timeout=5)

        if payload in res.text:
            return {"vulnerable": True, "type": "XSS"}

        return {"vulnerable": False}

    except Exception as e:
        return {"error": str(e)}
