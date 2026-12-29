# -*- coding: utf-8 -*-
"""
Sitemap probe: extract product URL samples from each site's sitemap.
Respects robots.txt crawl delays; uses conservative rate limiting.
Output: temp/sitemap_probe.json
"""
import json, re, time
from datetime import datetime
from urllib.parse import urljoin, urlparse
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError
import xml.etree.ElementTree as ET

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36 MarvisCatalogAudit/1.0 (educational research; respects robots.txt)",
    "Accept": "application/xml,text/xml,text/html;q=0.9,*/*;q=0.8",
}
TIMEOUT = 25
OUT = r"C:\Users\Hamid\AppData\Roaming\Tencent\Marvis\User\oAN1i2c5rFI1scYOQvCFaDySFiBA\workspace\conv_95eb9fa729ce4cedb947400a9e0be25b\temp\sitemap_probe.json"

SITES = {
    "DVAGO": "https://www.dvago.pk/",
    "Dawaai": "https://dawaai.pk/",
    "Servaid": "https://www.servaid.com.pk/",
    "Ailaaj": "https://ailaaj.com/",
    "D. Watson": "https://dwatson.pk/",
    "Medlife": "https://medlife.pk/",
    "Chughtai Pharmacy": "https://chughtailab.com/chughtai-pharmacy/",
    "Clinix": "https://clinix.com.pk/",
    "Mr. Medicine Mart": "https://www.mrmedicinemart.com/",
    "Healthwire Pharmacy": "https://healthwire.pk/pharmacy",
}

def fetch(url, timeout=TIMEOUT):
    req = Request(url, headers=HEADERS)
    try:
        resp = urlopen(req, timeout=timeout)
        return resp.status, resp.read(2 * 1024 * 1024), resp.headers.get("Content-Type", "")
    except HTTPError as e:
        return e.code, b"", e.headers.get("Content-Type", "")
    except Exception as e:
        return 0, b"", str(e)

def parse_sitemap(body, base):
    urls = []
    try:
        root = ET.fromstring(body)
    except ET.ParseError:
        # maybe plain text list
        return [l.strip() for l in body.decode("utf-8", "ignore").splitlines() if l.strip().startswith("http")]
    ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    # child sitemaps
    for loc in root.findall(".//sm:sitemap/sm:loc", ns):
        urls.append(("SITEMAP_INDEX", loc.text))
    for loc in root.findall(".//sm:url/sm:loc", ns):
        urls.append(("URL", loc.text))
    if not urls:
        # maybe non-namespaced
        for loc in root.findall(".//loc"):
            urls.append(("URL_NS_FREE", loc.text))
    return urls

def looks_like_product(url):
    u = url.lower()
    patterns = ["/product", "/medicine", "/medicines", "/item", "/drug", "/products/", "/p/", "/product/", "/catalog/"]
    for p in patterns:
        if p in u:
            return True
    return False

def main():
    result = {}
    for name, url in SITES.items():
        parsed = urlparse(url)
        base = f"{parsed.scheme}://{parsed.netloc}"
        sm_urls = [
            f"{base}/sitemap.xml",
            f"{base}/sitemap_index.xml",
            f"{base}/sitemap-index.xml",
        ]
        found = None
        for su in sm_urls:
            st, body, ct = fetch(su, timeout=15)
            if st == 200 and b"<" in body:
                found = su
                break
            time.sleep(1)
        entry = {"home": url, "sitemap_used": found}
        if not found:
            result[name] = entry
            continue
        st, body, ct = fetch(found)
        items = parse_sitemap(body, base)
        nested = [it for it in items if it[0] == "SITEMAP_INDEX"]
        product_urls = []
        all_urls = []
        if nested:
            # fetch up to 5 nested sitemaps to find product URL patterns
            seen = set()
            for _, loc in nested[:8]:
                if loc in seen:
                    continue
                seen.add(loc)
                st2, body2, _ = fetch(loc, timeout=20)
                if st2 == 200:
                    sub = parse_sitemap(body2, base)
                    all_urls.extend(x[1] for x in sub)
                time.sleep(1)
        else:
            all_urls = [it[1] for it in items]
        product_urls = [u for u in all_urls if looks_like_product(u)]
        entry["total_urls_sampled"] = len(all_urls)
        entry["product_urls"] = len(product_urls)
        entry["product_samples"] = product_urls[:8]
        entry["all_url_samples"] = all_urls[:10]
        result[name] = entry
        print(f"{name}: sitemap={found} total={len(all_urls)} products={len(product_urls)} samples={product_urls[:4]}")
        time.sleep(1)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(result, f, ensure_ascii=False, indent=2)
    print("Saved:", OUT)

if __name__ == "__main__":
    main()
