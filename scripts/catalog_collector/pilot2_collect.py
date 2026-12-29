# -*- coding: utf-8 -*-
"""
Pilot collection round 2: test product detail extraction on discovered URL patterns.
Rate-limited. Output: temp/pilot2_results.json
"""
import json, re, time, os
from urllib.parse import urljoin, urlparse
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36 MarvisCatalogPilot/1.0 (educational research; respects robots.txt)",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8,application/json;q=0.7",
    "Accept-Language": "en-US,en;q=0.9",
}
TIMEOUT = 30
OUT = r"C:\Users\Hamid\AppData\Roaming\Tencent\Marvis\User\oAN1i2c5rFI1scYOQvCFaDySFiBA\workspace\conv_95eb9fa729ce4cedb947400a9e0be25b\temp\pilot2_results.json"

URLS = {
    "Dawaai": [
        "https://dawaai.pk/medicine/cosarb-cream-27610.html",
        "https://dawaai.pk/medicine/pulmonol-120-ml-syp-7248.html",
    ],
    "Ailaaj": [
        "https://ailaaj.com/product/panadol-tab-500mg-200-s-10c81d5f",
        "https://ailaaj.com/product/aldomet-250mg-tab-10x10-s-1f11eb6c",
    ],
    "D.Watson": [
        "https://dwatson.pk/medicines.html",
        "https://dwatson.pk/medicines/pain-relief.html",
    ],
    "Mr.Medicine": [
        "https://www.mrmedicinemart.com/shop/category/medicines-online-pakistan-430",
    ],
    "Clinix": [
        "https://clinix.com.pk/shop/",
        "https://clinix.com.pk/product/",
        "https://clinix.com.pk/medicines",
    ],
    "Healthwire": [
        "https://healthwire.pk/pharmacy/medicine/glucophage-500mg-tab",
        "https://healthwire.pk/pharmacy/medicine/arinac-forte-tab",
    ],
    "Medlife_API": [
        "https://medlife.pk/wp-json/wp/v2/product/53229",
        "https://medlife.pk/wp-json/wp/v2/product?per_page=5",
    ],
}

def fetch(url, timeout=TIMEOUT):
    req = Request(url, headers=HEADERS)
    start = time.time()
    try:
        resp = urlopen(req, timeout=timeout)
        return resp.status, resp.read(3 * 1024 * 1024), resp.headers.get("Content-Type", ""), round(time.time()-start, 2), resp.geturl()
    except HTTPError as e:
        return e.code, b"", e.headers.get("Content-Type", ""), round(time.time()-start, 2), url
    except Exception as e:
        return 0, b"", str(e), round(time.time()-start, 2), url

def extract_jsonld(body):
    found = []
    for m in re.finditer(r'<script[^>]*type=["\']application/ld\+json["\'][^>]*>(.*?)</script>', body, re.S | re.I):
        raw = m.group(1).strip()
        try:
            found.append(json.loads(raw))
        except Exception:
            found.append({"__parse_error": True})
    return found

def extract_hrefs(body, base):
    hrefs = re.findall(r'href=["\']([^"\']+)["\']', body)
    return [urljoin(base, h) for h in hrefs]

def main():
    results = {}
    for name, urls in URLS.items():
        entry = []
        for i, u in enumerate(urls):
            st, body, ct, elapsed, final = fetch(u)
            bt = body.decode("utf-8", "replace")
            rec = {"url": u, "status": st, "content_type": ct, "elapsed_s": elapsed, "final_url": final, "body_bytes": len(body)}
            if st == 200:
                rec["jsonld"] = extract_jsonld(bt)
                hrefs = extract_hrefs(bt, final)
                if name == "D.Watson":
                    prod = [h for h in hrefs if re.search(r'/medicines/[^/]+\.html$|/medicines/[^/]+/[^/]+\.html$', h)]
                    rec["product_hrefs"] = list(dict.fromkeys(prod))[:15]
                elif name == "Mr.Medicine":
                    prod = [h for h in hrefs if re.search(r'/shop/products?/[^/]+', h) or re.search(r'/shop/product/', h)]
                    rec["product_hrefs"] = list(dict.fromkeys(prod))[:15]
                elif name == "Clinix":
                    prod = [h for h in hrefs if re.search(r'/product|/shop|/medicine', h, re.I)]
                    rec["product_hrefs"] = list(dict.fromkeys(prod))[:15]
                elif name == "Medlife_API":
                    try:
                        rec["api_json_sample"] = json.loads(bt)[:2] if name == "Medlife_API" and bt.strip().startswith("[") else json.loads(bt)
                        rec["api_fields"] = list(json.loads(bt)[0].keys())[:25] if isinstance(rec.get("api_json_sample"), list) and rec["api_json_sample"] else []
                    except Exception as e:
                        rec["api_error"] = str(e)
                elif name == "Healthwire":
                    prices = re.findall(r'Rs\.?\s?[\d,]+|"price"\s*:\s*"?[\d.]+', bt)
                    rec["price_samples"] = list(dict.fromkeys(prices))[:10]
            entry.append(rec)
            print(f"[{name}] {u} -> status={st} jsonld={len(rec.get('jsonld', []))} elapsed={elapsed}s")
            time.sleep(1.5)
        results[name] = entry
        time.sleep(1)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(results, f, ensure_ascii=False, indent=2)
    print("Saved:", OUT)

if __name__ == "__main__":
    main()
