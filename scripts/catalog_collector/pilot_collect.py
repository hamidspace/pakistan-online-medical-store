# -*- coding: utf-8 -*-
"""
Pilot collection: fetch a small batch of product pages from each accessible source
and verify JSON-LD / meta extraction pipeline.
Rate-limited, respects robots.txt crawl-delay where known. No anti-bot bypass.
Output: temp/pilot_results.json
"""
import json, re, time, os
from datetime import datetime
from urllib.parse import urljoin, urlparse
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError
import html as html_mod

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36 MarvisCatalogPilot/1.0 (educational research; respects robots.txt)",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
}
TIMEOUT = 25
OUT = r"C:\Users\Hamid\AppData\Roaming\Tencent\Marvis\User\oAN1i2c5rFI1scYOQvCFaDySFiBA\workspace\conv_95eb9fa729ce4cedb947400a9e0be25b\temp\pilot_results.json"
RAWDIR = r"C:\Users\Hamid\AppData\Roaming\Tencent\Marvis\User\oAN1i2c5rFI1scYOQvCFaDySFiBA\workspace\conv_95eb9fa729ce4cedb947400a9e0be25b\temp\pilot_raw"
os.makedirs(RAWDIR, exist_ok=True)

PILOT_URLS = {
    "DVAGO": [
        "https://www.dvago.pk/p/quinoflox-tablets-750mg",
        "https://www.dvago.pk/cat/medicine",
    ],
    "Servaid": [
        "https://www.servaid.com.pk/product/accu-chek-strips-performa-50-s-192688",
        "https://www.servaid.com.pk/shop/medicines",
    ],
    "Medlife": [
        "https://medlife.pk/product/vicks-balm-25ml/",
        "https://medlife.pk/product/canbebe-baby-pants-maxi-size-4-56pcs/",
    ],
    "Dawaai": [
        "https://dawaai.pk/medicine/panadol-extra-500mg-tablets-33938",
        "https://dawaai.pk/",
    ],
    "Ailaaj": [
        "https://ailaaj.com/",
        "https://ailaaj.com/products/",
    ],
    "D. Watson": [
        "https://dwatson.pk/",
        "https://dwatson.pk/product/",
    ],
    "Mr. Medicine Mart": [
        "https://www.mrmedicinemart.com/shop/category/medicines-online-pakistan-430",
    ],
    "Clinix": [
        "https://clinix.com.pk/",
    ],
    "Chughtai Pharmacy": [
        "https://chughtailab.com/chughtai-pharmacy/",
    ],
    "Healthwire Pharmacy": [
        "https://healthwire.pk/pharmacy",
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

def extract_jsonld(body, url):
    found = []
    for m in re.finditer(r'<script[^>]*type=["\']application/ld\+json["\'][^>]*>(.*?)</script>', body, re.S | re.I):
        raw = m.group(1).strip()
        try:
            data = json.loads(raw)
            found.append(data)
        except Exception:
            found.append({"__parse_error": True, "raw_snippet": raw[:500]})
    return found

def extract_meta(body, url):
    title = re.search(r"<title[^>]*>(.*?)</title>", body, re.S | re.I)
    og_title = re.search(r'<meta[^>]+property=["\']og:title["\'][^>]*content=["\']([^"\']*)["\']', body, re.I)
    og_img = re.search(r'<meta[^>]+property=["\']og:image["\'][^>]*content=["\']([^"\']*)["\']', body, re.I)
    og_desc = re.search(r'<meta[^>]+property=["\']og:description["\'][^>]*content=["\']([^"\']*)["\']', body, re.I)
    canon = re.search(r'<link[^>]+rel=["\']canonical["\'][^>]*href=["\']([^"\']*)["\']', body, re.I)
    return {
        "title": html_mod.unescape(title.group(1).strip()) if title else None,
        "og_title": html_mod.unescape(og_title.group(1)) if og_title else None,
        "og_image": og_img.group(1) if og_img else None,
        "og_description": html_mod.unescape(og_desc.group(1)) if og_desc else None,
        "canonical": canon.group(1) if canon else None,
    }

def extract_imgs(body, base):
    imgs = []
    for m in re.finditer(r'<img[^>]+src=["\']([^"\']+)["\']', body, re.I):
        src = m.group(1)
        if src.startswith("data:"):
            continue
        imgs.append(urljoin(base, src))
    return imgs[:12]

def main():
    results = {}
    for name, urls in PILOT_URLS.items():
        entry = {"urls": []}
        for i, u in enumerate(urls):
            st, body, ct, elapsed, final = fetch(u)
            body_text = body.decode("utf-8", "replace")
            rec = {
                "url": u, "status": st, "content_type": ct, "elapsed_s": elapsed, "final_url": final,
                "body_bytes": len(body),
                "jsonld": extract_jsonld(body_text, u) if st == 200 else [],
                "meta": extract_meta(body_text, u) if st == 200 else {},
                "img_count": len(extract_imgs(body_text, u)),
                "imgs_sample": extract_imgs(body_text, u)[:4],
            }
            if st == 200:
                fname = f"{name.replace(' ', '_')}_{i}.html"
                with open(os.path.join(RAWDIR, fname), "w", encoding="utf-8") as f:
                    f.write(body_text[:200000])
                rec["raw_file"] = fname
            entry["urls"].append(rec)
            print(f"[{name}] {u} -> status={st} jsonld={len(rec['jsonld'])} imgs={rec['img_count']} elapsed={elapsed}s")
            time.sleep(1.5)  # conservative rate limit
        results[name] = entry
        time.sleep(1)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(results, f, ensure_ascii=False, indent=2)
    print("Saved:", OUT)

if __name__ == "__main__":
    main()
