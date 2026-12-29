# -*- coding: utf-8 -*-
"""
Pakistan Online Pharmacy Catalog Collector
Collects product info from 8 accessible Pakistani online pharmacy sources.
- Respects robots.txt crawl-delay per source
- Checkpoint-based resume (data/raw/checkpoint.json)
- Raw JSON records saved to data/raw/{source}/{seq}.json
- Failed fetches logged to logs/failed_products.csv

Usage: python catalog_collector.py --source SOURCE [--limit N] [--start N] [--reset]
"""
import argparse, csv, json, os, re, sys, time
from datetime import datetime
from urllib.parse import urljoin, urlparse, parse_qs, urlencode
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

BASE = r"D:\online medical store project"
RAW_DIR = os.path.join(BASE, "data", "raw")
LOG_DIR = os.path.join(BASE, "logs")
CKPT = os.path.join(RAW_DIR, "checkpoint.json")
FAIL_LOG = os.path.join(LOG_DIR, "failed_products.csv")

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36 MarvisCatalogCollector/1.0 (educational catalog research; respects robots.txt)",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,application/json;q=0.8,*/*;q=0.7",
    "Accept-Language": "en-US,en;q=0.9",
}
TIMEOUT = 30
CRAWL_DELAY = {
    "DVAGO": 1.0, "Servaid": 1.0, "Medlife": 2.0, "Dawaai": 2.0,
    "Ailaaj": 1.5, "Healthwire": 1.0, "Mr.Medicine": 2.0, "D.Watson": 5.0,
}

def log(msg):
    print(f"[{datetime.now().strftime('%H:%M:%S')}] {msg}", flush=True)

def fetch(url, delay=1.5):
    time.sleep(delay)
    req = Request(url, headers=HEADERS)
    try:
        resp = urlopen(req, timeout=TIMEOUT)
        ct = resp.headers.get("Content-Type", "")
        return resp.status, resp.read(5 * 1024 * 1024).decode("utf-8", "replace"), ct
    except HTTPError as e:
        return e.code, "", e.headers.get("Content-Type", "")
    except Exception as e:
        return 0, "", str(e)

def extract_jsonld(body):
    found = []
    for m in re.finditer(r'<script[^>]*type=["\']application/ld\+json["\'][^>]*>(.*?)</script>', body, re.S | re.I):
        raw = m.group(1).strip()
        try:
            found.append(json.loads(raw))
        except Exception:
            pass
    return found

def find_product_in_jsonld(ld_list):
    """Return Product node if present (handles @graph)."""
    for ld in ld_list:
        if isinstance(ld, dict):
            t = ld.get("@type")
            if t == "Product" or (isinstance(t, list) and "Product" in t):
                return ld
            g = ld.get("@graph")
            if isinstance(g, list):
                for x in g:
                    if isinstance(x, dict) and x.get("@type") == "Product":
                        return x
    return None

def norm_price(v):
    """Normalize price to float PKR."""
    if v is None:
        return None
    s = str(v).replace("Rs.", "").replace("Rs", "").replace("PKR", "").replace(",", "").strip()
    s = re.sub(r'[^\d.]', '', s)
    try:
        return float(s) if s else None
    except Exception:
        return None

def build_record(source, url, name=None, brand=None, manufacturer=None, category=None,
                 sku=None, description=None, images=None, price=None, currency="PKR",
                 availability=None, extra=None, raw_jsonld=None, html=None):
    rec = {
        "source": source,
        "source_url": url,
        "scraped_at": datetime.now().isoformat(timespec="seconds"),
        "name": name,
        "brand": brand,
        "manufacturer": manufacturer,
        "category": category,
        "sku": sku,
        "description": description,
        "image_urls": images or [],
        "price_pkr": price,
        "currency": currency,
        "availability": availability,
        "extra": extra or {},
        "raw_jsonld": raw_jsonld or [],
    }
    return rec

def save_record(source, seq, rec):
    d = os.path.join(RAW_DIR, source)
    os.makedirs(d, exist_ok=True)
    with open(os.path.join(d, f"{seq:05d}.json"), "w", encoding="utf-8") as f:
        json.dump(rec, f, ensure_ascii=False, indent=1)

def load_checkpoint():
    if os.path.exists(CKPT):
        with open(CKPT, encoding="utf-8") as f:
            return json.load(f)
    return {}

def save_checkpoint(cp):
    os.makedirs(os.path.dirname(CKPT), exist_ok=True)
    with open(CKPT, "w", encoding="utf-8") as f:
        json.dump(cp, f, ensure_ascii=False, indent=1)

def log_failure(source, url, reason):
    os.makedirs(LOG_DIR, exist_ok=True)
    new = not os.path.exists(FAIL_LOG)
    with open(FAIL_LOG, "a", encoding="utf-8", newline="") as f:
        w = csv.writer(f)
        if new:
            w.writerow(["source", "url", "reason", "time"])
        w.writerow([source, url, reason, datetime.now().isoformat(timespec="seconds")])

# ---------------- Source adapters ----------------

def get_all_sitemap_urls(sitemap_url, delay=0.5, depth=0, seen=None):
    """Recursively resolve sitemap index to leaf URLs."""
    if seen is None:
        seen = set()
    if sitemap_url in seen:
        return []
    seen.add(sitemap_url)
    st, body, ct = fetch(sitemap_url, delay=delay)
    if st != 200:
        return []
    urls = re.findall(r'<loc>([^<]+)</loc>', body)
    # is it an index?
    if '<sitemapindex' in body or '<sitemapindex ' in body:
        out = []
        for sub in urls:
            out.extend(get_all_sitemap_urls(sub, delay=delay, depth=depth + 1, seen=seen))
        return out
    return urls

def collect_dvago(limit, start=0):
    """DVAGO: sitemap product URLs -> JSON-LD"""
    cp = load_checkpoint(); done = cp.get("DVAGO", {}).get("done", [])
    sitemap_url = "https://www.dvago.pk/sitemap.xml"
    urls = get_all_sitemap_urls(sitemap_url)
    if not urls:
        return "DVAGO sitemap fetch failed/empty"
    prod_urls = [u for u in urls if re.search(r'/p/', u)]
    log(f"DVAGO sitemap: {len(prod_urls)} product URLs")
    candidates = [u for u in prod_urls if u not in done][start:start + limit]
    log(f"DVAGO collecting {len(candidates)} products")
    seq = len(done)
    for u in candidates:
        st, body, ct = fetch(u, delay=CRAWL_DELAY["DVAGO"])
        if st != 200:
            log_failure("DVAGO", u, f"http {st}")
            seq += 1; done.append(u); continue
        ld = extract_jsonld(body)
        p = find_product_in_jsonld(ld)
        if not p:
            # fallback: parse meta og
            m_title = re.search(r'<meta[^>]+property=["\']og:title["\'][^>]+content=["\']([^"\']+)["\']', body)
            name = m_title.group(1) if m_title else None
            m_img = re.search(r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']+)["\']', body)
            images = [m_img.group(1)] if m_img else []
            rec = build_record("DVAGO", u, name=name, images=images, raw_jsonld=ld)
        else:
            offers = p.get("offers") or {}
            if isinstance(offers, dict):
                price = norm_price(offers.get("price")); avail = offers.get("availability")
            elif isinstance(offers, list) and offers:
                o = offers[0]; price = norm_price(o.get("price")); avail = o.get("availability")
            else:
                price = None; avail = None
            imgs = p.get("image")
            if isinstance(imgs, list):
                imgs = [i if isinstance(i, str) else (i.get("url") if isinstance(i, dict) else None) for i in imgs]
            elif isinstance(imgs, dict):
                imgs = [imgs.get("url")]
            elif isinstance(imgs, str):
                imgs = [imgs]
            brand = p.get("brand")
            if isinstance(brand, dict):
                brand = brand.get("name")
            rec = build_record("DVAGO", u,
                name=p.get("name"), brand=brand,
                category=p.get("category"), sku=p.get("sku"),
                description=(p.get("description") or "").strip() or None,
                images=imgs or [], price=price, availability=avail,
                extra={"offers": offers} if isinstance(offers, dict) else {},
                raw_jsonld=ld)
        save_record("DVAGO", seq, rec)
        done.append(u); seq += 1
        if seq % 25 == 0:
            log(f"DVAGO progress: {seq} saved")
            cp.setdefault("DVAGO", {})["done"] = done
            save_checkpoint(cp)
    cp.setdefault("DVAGO", {})["done"] = done
    save_checkpoint(cp)
    return f"DVAGO done: {seq - start} attempted, total done {len(done)}"

def collect_servaid(limit, start=0):
    """Servaid: sitemap product URLs -> JSON-LD"""
    cp = load_checkpoint(); done = cp.get("Servaid", {}).get("done", [])
    urls = get_all_sitemap_urls("https://www.servaid.com.pk/sitemap.xml")
    if not urls:
        return "Servaid sitemap fetch failed/empty"
    prod_urls = [u for u in urls if re.search(r'/product/', u)]
    log(f"Servaid sitemap: {len(prod_urls)} product URLs")
    candidates = [u for u in prod_urls if u not in done][start:start + limit]
    seq = len(done)
    for u in candidates:
        st, body, ct = fetch(u, delay=CRAWL_DELAY["Servaid"])
        if st != 200:
            log_failure("Servaid", u, f"http {st}"); seq += 1; done.append(u); continue
        ld = extract_jsonld(body)
        p = find_product_in_jsonld(ld)
        if not p:
            log_failure("Servaid", u, "no product jsonld"); seq += 1; done.append(u); continue
        offers = p.get("offers") or {}
        if isinstance(offers, dict):
            price = norm_price(offers.get("price")); avail = offers.get("availability")
        elif isinstance(offers, list) and offers:
            o = offers[0]; price = norm_price(o.get("price")); avail = o.get("availability")
        else:
            price = None; avail = None
        imgs = p.get("image")
        if isinstance(imgs, list): imgs = [i for i in imgs if isinstance(i, str)]
        elif isinstance(imgs, str): imgs = [imgs]
        else: imgs = []
        brand = p.get("brand")
        if isinstance(brand, dict): brand = brand.get("name")
        rec = build_record("Servaid", u,
            name=p.get("name"), brand=brand, category=p.get("category"), sku=p.get("sku"),
            description=(p.get("description") or "").strip() or None,
            images=imgs, price=price, availability=avail,
            extra={"offers": offers} if isinstance(offers, dict) else {},
            raw_jsonld=ld)
        save_record("Servaid", seq, rec)
        done.append(u); seq += 1
        if seq % 25 == 0:
            log(f"Servaid progress: {seq} saved")
            cp.setdefault("Servaid", {})["done"] = done; save_checkpoint(cp)
    cp.setdefault("Servaid", {})["done"] = done
    save_checkpoint(cp)
    return f"Servaid done: total done {len(done)}"

def collect_dawaai(limit, start=0):
    """Dawaai: category pages -> product links -> JSON-LD Product+Drug"""
    cp = load_checkpoint(); state = cp.get("Dawaai", {})
    done = state.get("done", [])
    cat_done = state.get("cat_done", [])
    cats = ["alimentary-tract-metabolism-2", "anti-infective-systemic-8", "antidote-16",
            "blood-blood-forming-organs-3", "cardiovascular-system-4", "central-nervous-system-2-12",
            "cytostatic-1-10", "dermatologicals-5", "genito-urinary-system-sex-hormones-6",
            "musculo-skeletal-system-7", "nervous-system-9", "respiratory-system-11",
            "sensory-organs-13", "various-15", "vitamins-minerals-14"]
    pending_cats = [c for c in cats if c not in cat_done]
    if pending_cats:
        log(f"Dawaai fetching {len(pending_cats)} category pages")
        for c in pending_cats:
            url = f"https://dawaai.pk/medicine-category/{c}"
            st, body, ct = fetch(url, delay=CRAWL_DELAY["Dawaai"])
            if st != 200:
                log_failure("Dawaai", url, f"http {st}"); cat_done.append(c); continue
            hrefs = re.findall(r'href=["\']([^"\']+)["\']', body)
            prod = [urljoin(url, h) for h in hrefs if re.search(r'/medicine/[^"\']+\.html', h)]
            for p in prod:
                if p not in done:
                    done.append(p)
            cat_done.append(c)
            log(f"Dawaai category {c}: +{len(prod)} links (total {len(done)})")
            cp.setdefault("Dawaai", {}).update({"done": done, "cat_done": cat_done})
            save_checkpoint(cp)
    log(f"Dawaai total unique product URLs: {len(done)}")
    todo = [u for u in done if not os.path.exists(os.path.join(RAW_DIR, "Dawaai", f"{done.index(u):05d}.json"))]
    # simpler: track processed separately
    processed = state.get("processed", [])
    candidates = [u for u in done if u not in processed][:limit]
    seq = len(processed)
    for u in candidates:
        st, body, ct = fetch(u, delay=CRAWL_DELAY["Dawaai"])
        if st != 200:
            log_failure("Dawaai", u, f"http {st}"); seq += 1; processed.append(u); continue
        ld = extract_jsonld(body)
        p = find_product_in_jsonld(ld)
        if not p:
            log_failure("Dawaai", u, "no product jsonld"); seq += 1; processed.append(u); continue
        offers = p.get("offers") or {}
        price = norm_price(offers.get("price")) if isinstance(offers, dict) else None
        avail = offers.get("availability") if isinstance(offers, dict) else None
        imgs = p.get("image")
        if isinstance(imgs, list): imgs = [i for i in imgs if isinstance(i, str)]
        elif isinstance(imgs, str): imgs = [imgs]
        else: imgs = []
        brand = p.get("brand")
        if isinstance(brand, dict): brand = brand.get("name")
        extra = {"product_id": p.get("productID"), "prescription_status": None, "dosage_form": None}
        # Drug node enriches
        for x in ld:
            if isinstance(x, dict) and x.get("@type") == "Drug":
                extra["prescription_status"] = x.get("prescriptionStatus")
                extra["dosage_form"] = x.get("dosageForm")
                if not extra.get("manufacturer"):
                    extra["manufacturer"] = x.get("manufacturer")
        rec = build_record("Dawaai", u,
            name=p.get("name"), brand=brand, category=p.get("category"), sku=p.get("sku"),
            description=(p.get("description") or "").strip() or None,
            images=imgs, price=price, availability=avail, extra=extra, raw_jsonld=ld)
        save_record("Dawaai", seq, rec)
        processed.append(u); seq += 1
        if seq % 25 == 0:
            log(f"Dawaai progress: {seq} saved")
            cp.setdefault("Dawaai", {}).update({"done": done, "cat_done": cat_done, "processed": processed})
            save_checkpoint(cp)
    cp.setdefault("Dawaai", {}).update({"done": done, "cat_done": cat_done, "processed": processed})
    save_checkpoint(cp)
    return f"Dawaai done: {len(processed)} processed"

def collect_ailaaj(limit, start=0):
    """Ailaaj: category pages paginated -> product links -> JSON-LD"""
    cp = load_checkpoint(); state = cp.get("Ailaaj", {})
    done = state.get("done", [])
    cats = ["medications", "vitamins", "home-health-care", "hair-care", "skin-care",
            "daily-essentials", "mom-baby"]
    # discover category URLs from homepage if not present
    if not state.get("cats_loaded"):
        st, body, ct = fetch("https://ailaaj.com/", delay=0)
        if st == 200:
            hrefs = re.findall(r'href=["\']([^"\']+)["\']', body)
            nav = [urljoin("https://ailaaj.com/", h) for h in hrefs if re.search(r'/category/[a-z0-9\-]+$', h)]
            cats = list(dict.fromkeys(nav))
        state["cats_loaded"] = True
        log(f"Ailaaj categories: {cats}")
    # gather product URLs across category pages
    if not state.get("urls_gathered"):
        for c in cats:
            page = 1
            while page <= 3:
                sep = "&" if "?" in c else "?"
                u = f"{c}{sep}page={page}&sort=relevance&view=grid"
                st, body, ct = fetch(u, delay=CRAWL_DELAY["Ailaaj"])
                if st != 200:
                    break
                hrefs = re.findall(r'href=["\']([^"\']+)["\']', body)
                prod = [urljoin(c, h) for h in hrefs if re.search(r'/product/[a-z0-9\-]+-[a-f0-9]{8}', h)]
                new = [p for p in prod if p not in done]
                done.extend(new)
                log(f"Ailaaj {c} page {page}: +{len(new)} products (total {len(done)})")
                if not new or len(new) < 10:
                    break
                page += 1
            cp.setdefault("Ailaaj", {})["done"] = done
            save_checkpoint(cp)
        state["urls_gathered"] = True
        cp.setdefault("Ailaaj", {}).update(state)
        save_checkpoint(cp)
    processed = state.get("processed", [])
    candidates = [u for u in done if u not in processed][:limit]
    seq = len(processed)
    for u in candidates:
        st, body, ct = fetch(u, delay=CRAWL_DELAY["Ailaaj"])
        if st != 200:
            log_failure("Ailaaj", u, f"http {st}"); seq += 1; processed.append(u); continue
        ld = extract_jsonld(body)
        p = find_product_in_jsonld(ld)
        if not p:
            log_failure("Ailaaj", u, "no product jsonld"); seq += 1; processed.append(u); continue
        offers = p.get("offers") or {}
        price = norm_price(offers.get("price")) if isinstance(offers, dict) else None
        avail = offers.get("availability") if isinstance(offers, dict) else None
        imgs = p.get("image")
        if isinstance(imgs, list): imgs = [i for i in imgs if isinstance(i, str)]
        elif isinstance(imgs, str): imgs = [imgs]
        else: imgs = []
        brand = p.get("brand"); manufacturer = p.get("manufacturer")
        if isinstance(brand, dict): brand = brand.get("name")
        if isinstance(manufacturer, dict): manufacturer = manufacturer.get("name")
        faq = None
        for x in ld:
            if isinstance(x, dict) and x.get("@type") == "FAQPage":
                faq = x
        rec = build_record("Ailaaj", u,
            name=p.get("name"), brand=brand, manufacturer=manufacturer,
            category=p.get("category"), sku=p.get("sku"),
            description=(p.get("description") or "").strip() or None,
            images=imgs, price=price, availability=avail,
            extra={"faq": faq} if faq else {}, raw_jsonld=ld)
        save_record("Ailaaj", seq, rec)
        processed.append(u); seq += 1
        if seq % 25 == 0:
            log(f"Ailaaj progress: {seq} saved")
            cp.setdefault("Ailaaj", {}).update({"done": done, **state, "processed": processed})
            save_checkpoint(cp)
    cp.setdefault("Ailaaj", {}).update({"done": done, **state, "processed": processed})
    save_checkpoint(cp)
    return f"Ailaaj done: {len(processed)} processed (discovered {len(done)})"

def collect_healthwire(limit, start=0):
    """Healthwire: /pharmacy/medicines paginated -> product JSON-LD"""
    cp = load_checkpoint(); state = cp.get("Healthwire", {})
    done = state.get("done", [])
    if not state.get("urls_gathered"):
        page = 1
        while len(done) < 800 and page <= 40:
            u = f"https://healthwire.pk/pharmacy/medicines/?page={page}"
            st, body, ct = fetch(u, delay=CRAWL_DELAY["Healthwire"])
            if st != 200:
                break
            hrefs = re.findall(r'href=["\']([^"\']+)["\']', body)
            prod = [urljoin("https://healthwire.pk", h) for h in hrefs if re.search(r'/pharmacy/medicine/[a-z0-9\-]+$', h)]
            new = [p for p in prod if p not in done]
            done.extend(new)
            log(f"Healthwire page {page}: +{len(new)} products (total {len(done)})")
            if not new or len(new) < 10:
                break
            page += 1
        state["urls_gathered"] = True
        state["done"] = done
        cp.setdefault("Healthwire", {}).update(state)
        save_checkpoint(cp)
    processed = state.get("processed", [])
    candidates = [u for u in done if u not in processed][:limit]
    seq = len(processed)
    for u in candidates:
        st, body, ct = fetch(u, delay=CRAWL_DELAY["Healthwire"])
        if st != 200:
            log_failure("Healthwire", u, f"http {st}"); seq += 1; processed.append(u); continue
        ld = extract_jsonld(body)
        p = find_product_in_jsonld(ld)
        if not p:
            log_failure("Healthwire", u, "no product jsonld"); seq += 1; processed.append(u); continue
        offers = p.get("offers") or {}
        price = norm_price(offers.get("price")) if isinstance(offers, dict) else None
        avail = offers.get("availability") if isinstance(offers, dict) else None
        imgs = p.get("image")
        if isinstance(imgs, list): imgs = [i for i in imgs if isinstance(i, str)]
        elif isinstance(imgs, str): imgs = [imgs]
        else: imgs = []
        brand = p.get("brand")
        if isinstance(brand, dict): brand = brand.get("name")
        extra = {"product_id": p.get("productId"), "prescription_status": None, "dosage_form": None, "non_proprietary_name": None}
        for x in ld:
            if isinstance(x, dict) and x.get("@type") == "Drug":
                extra["prescription_status"] = x.get("prescriptionStatus")
                extra["dosage_form"] = x.get("dosageForm")
                extra["non_proprietary_name"] = x.get("nonProprietaryName")
        rec = build_record("Healthwire", u,
            name=p.get("name"), brand=brand, category=p.get("category"), sku=p.get("sku"),
            description=(p.get("description") or "").strip() or None,
            images=imgs, price=price, availability=avail, extra=extra, raw_jsonld=ld)
        save_record("Healthwire", seq, rec)
        processed.append(u); seq += 1
        if seq % 25 == 0:
            log(f"Healthwire progress: {seq} saved")
            cp.setdefault("Healthwire", {}).update({"done": done, **state, "processed": processed})
            save_checkpoint(cp)
    cp.setdefault("Healthwire", {}).update({"done": done, **state, "processed": processed})
    save_checkpoint(cp)
    return f"Healthwire done: {len(processed)} processed (discovered {len(done)})"

def collect_medlife(limit, start=0):
    """Medlife: wp-json REST API paginated"""
    cp = load_checkpoint(); state = cp.get("Medlife", {})
    processed = state.get("processed", 0)
    target = processed + limit
    seq = processed
    page = state.get("page", 1)
    while seq < target and page <= 30:
        u = f"https://medlife.pk/wp-json/wp/v2/product?per_page=20&page={page}"
        st, body, ct = fetch(u, delay=CRAWL_DELAY["Medlife"])
        if st != 200:
            log_failure("Medlife", u, f"http {st}")
            break
        try:
            items = json.loads(body)
        except Exception as e:
            log_failure("Medlife", u, f"json error {e}")
            break
        if not items:
            break
        for it in items:
            if seq >= target:
                break
            link = it.get("link", "")
            title = (it.get("title") or {}).get("rendered") or it.get("slug", "")
            content = re.sub(r'<[^>]+>', '', (it.get("content") or {}).get("rendered", "")).strip()
            excerpt = re.sub(r'<[^>]+>', '', (it.get("excerpt") or {}).get("rendered", "")).strip()
            brand = None; category = None
            if it.get("product_brand"):
                try:
                    brand = "; ".join([b.get("name", "") for b in it["product_brand"] if isinstance(b, dict)]) or None
                except Exception:
                    pass
            if it.get("product_cat"):
                try:
                    category = "; ".join([c.get("name", "") for c in it["product_cat"] if isinstance(c, dict)]) or None
                except Exception:
                    pass
            imgs = []
            if it.get("featured_media"):
                imgs = [f"https://medlife.pk/wp-json/wp/v2/media/{it['featured_media']}"]
            price = None; desc = (content or excerpt) or None
            # enrich from product page HTML (price, brand, images via JSON-LD)
            st2, body2, ct2 = fetch(link, delay=0.5)
            if st2 == 200:
                ld2 = extract_jsonld(body2)
                p2 = find_product_in_jsonld(ld2)
                if p2:
                    offers = p2.get("offers") or {}
                    if isinstance(offers, dict):
                        price = norm_price(offers.get("price"))
                    elif isinstance(offers, list) and offers:
                        price = norm_price(offers[0].get("price"))
                    b2 = p2.get("brand")
                    if isinstance(b2, dict):
                        b2 = b2.get("name")
                    if b2 and not brand:
                        brand = b2
                    im2 = p2.get("image")
                    if isinstance(im2, list):
                        im2 = [i for i in im2 if isinstance(i, str)]
                    elif isinstance(im2, str):
                        im2 = [im2]
                    else:
                        im2 = []
                    if im2:
                        imgs = im2
                    d2 = (p2.get("description") or "").strip() or None
                    if d2:
                        desc = re.sub(r'<[^>]+>', '', d2).strip()
            rec = build_record("Medlife", link, name=title, brand=brand, category=category,
                sku=str(it.get("id")), description=desc,
                images=imgs, price=price,
                extra={"wp_id": it.get("id"), "excerpt": excerpt},
                raw_jsonld=[{"@type": "wp_product", "id": it.get("id"), "slug": it.get("slug")}])
            save_record("Medlife", seq, rec)
            seq += 1
        page += 1
        if seq % 25 == 0:
            log(f"Medlife progress: {seq} saved")
            cp.setdefault("Medlife", {}).update({"processed": seq, "page": page})
            save_checkpoint(cp)
    cp.setdefault("Medlife", {}).update({"processed": seq, "page": page})
    save_checkpoint(cp)
    return f"Medlife done: {seq} processed (page {page})"

def collect_mrmedicine(limit, start=0):
    """Mr.Medicine: category pages -> /shop/slug-id -> JSON-LD"""
    cp = load_checkpoint(); state = cp.get("Mr.Medicine", {})
    done = state.get("done", [])
    if not state.get("urls_gathered"):
        # get category links from medicines category page
        u = "https://www.mrmedicinemart.com/shop/category/medicines-online-pakistan-430"
        st, body, ct = fetch(u, delay=0)
        if st == 200:
            anchors = re.findall(r'<a[^>]+href=["\']([^"\']+)["\'][^>]*>(.*?)</a>', body, re.S)
            seen = set()
            for href, txt in anchors:
                t = re.sub(r'<[^>]+>', '', txt).strip(); t = re.sub(r'\s+', ' ', t)
                full = urljoin(u, href)
                if re.search(r'/shop/[a-z0-9\-]+-\d+$', full) and t and len(t) > 3 and full not in seen:
                    seen.add(full)
                    done.append({"url": full, "name": t})
        log(f"Mr.Medicine discovered {len(done)} products from medicines category")
        state["urls_gathered"] = True
        state["done"] = done
        cp.setdefault("Mr.Medicine", {}).update(state)
        save_checkpoint(cp)
    processed = state.get("processed", [])
    candidates = [d for d in done if d["url"] not in processed][:limit]
    seq = len(processed)
    for d in candidates:
        u = d["url"]
        st, body, ct = fetch(u, delay=CRAWL_DELAY["Mr.Medicine"])
        if st != 200:
            log_failure("Mr.Medicine", u, f"http {st}"); seq += 1; processed.append(u); continue
        ld = extract_jsonld(body)
        p = find_product_in_jsonld(ld)
        if not p:
            # fallback parse title/price
            m_title = re.search(r'<title[^>]*>(.*?)</title>', body, re.S)
            name = re.sub(r'\s*\|\s*.*$', '', (m_title.group(1) if m_title else d["name"] or "")).strip()
            m_price = re.search(r'itemprop=["\']price["\'][^>]*content=["\']([\d.]+)["\']', body)
            price = norm_price(m_price.group(1)) if m_price else None
            m_img = re.search(r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']+)["\']', body)
            imgs = [m_img.group(1)] if m_img else []
            rec = build_record("Mr.Medicine", u, name=name, images=imgs, price=price, raw_jsonld=ld)
        else:
            offers = p.get("offers") or {}
            price = norm_price(offers.get("price")) if isinstance(offers, dict) else None
            avail = offers.get("availability") if isinstance(offers, dict) else None
            imgs = p.get("image")
            if isinstance(imgs, list): imgs = [i for i in imgs if isinstance(i, str)]
            elif isinstance(imgs, str): imgs = [imgs]
            else: imgs = []
            brand = p.get("brand")
            if isinstance(brand, dict): brand = brand.get("name")
            rec = build_record("Mr.Medicine", u,
                name=p.get("name"), brand=brand, category=p.get("category"), sku=p.get("sku"),
                description=(p.get("description") or "").strip() or None,
                images=imgs, price=price, availability=avail,
                extra={"offers": offers} if isinstance(offers, dict) else {}, raw_jsonld=ld)
        save_record("Mr.Medicine", seq, rec)
        processed.append(u); seq += 1
        if seq % 25 == 0:
            log(f"Mr.Medicine progress: {seq} saved")
            cp.setdefault("Mr.Medicine", {}).update({"done": done, "processed": processed, **state})
            save_checkpoint(cp)
    cp.setdefault("Mr.Medicine", {}).update({"done": done, "processed": processed, **state})
    save_checkpoint(cp)
    return f"Mr.Medicine done: {len(processed)} processed"

def collect_dwatson(limit, start=0):
    """D.Watson: category pages -> top-level /slug.html product pages -> HTML parse"""
    cp = load_checkpoint(); state = cp.get("D.Watson", {})
    done = state.get("done", [])
    if not state.get("urls_gathered"):
        # gather subcategory pages from medicines.html
        u = "https://dwatson.pk/medicines.html"
        st, body, ct = fetch(u, delay=0)
        if st != 200:
            return f"DWatson category fetch failed {st}"
        hrefs = re.findall(r'href=["\']([^"\']+)["\']', body)
        cats = [urljoin(u, h) for h in hrefs if re.search(r'/medicines/[^/]+\.html$', h)]
        cats = list(dict.fromkeys(cats))[:15]
        log(f"DWatson subcategories: {len(cats)}")
        seen = set()
        for c in cats[:8]:
            st2, body2, ct2 = fetch(c, delay=CRAWL_DELAY["D.Watson"])
            if st2 != 200:
                continue
            anchors = re.findall(r'<a[^>]+href=["\']([^"\']+)["\'][^>]*>\s*<img[^>]+src=["\']([^"\']+)["\']', body2)
            for h, s in anchors:
                full = urljoin(c, h)
                if re.search(r'\.html$', full) and "media/catalog" in s and full not in seen:
                    seen.add(full)
                    done.append({"url": full, "img": urljoin(c, s), "category": c})
            # fallback: product-item-name anchors
            names = re.findall(r'class="[^"]*product-item-name[^"]*"[^>]*>\s*<a[^>]+href=["\']([^"\']+)["\'][^>]*>(.*?)</a>', body2, re.S)
            for h, t in names:
                full = urljoin(c, h)
                if full not in seen and re.search(r'\.html$', full):
                    seen.add(full)
                    done.append({"url": full, "img": None, "category": c, "name": re.sub(r'<[^>]+>', '', t).strip()[:120]})
            log(f"DWatson cat {c}: total discovered {len(done)}")
            cp.setdefault("D.Watson", {}).update({"done": done, "urls_gathered": True})
            save_checkpoint(cp)
        state["urls_gathered"] = True
        cp.setdefault("D.Watson", {}).update(state)
        save_checkpoint(cp)
    processed = state.get("processed", [])
    candidates = [d for d in done if d["url"] not in processed][:limit]
    seq = len(processed)
    for d in candidates:
        u = d["url"]
        st, body, ct = fetch(u, delay=CRAWL_DELAY["D.Watson"])
        if st != 200:
            log_failure("D.Watson", u, f"http {st}"); seq += 1; processed.append(u); continue
        m_title = re.search(r'<title[^>]*>(.*?)</title>', body, re.S)
        title = m_title.group(1).strip() if m_title else ""
        name = re.sub(r'\s*\|\s*.*$', '', title)
        m_price = re.search(r'"price"\s*:\s*"?([\d.]+)["]?', body)
        price = norm_price(m_price.group(1)) if m_price else None
        # find product images
        imgs = []
        for m in re.finditer(r'src=["\']([^"\']*media/catalog/product[^"\']+)["\']', body):
            imgs.append(urljoin(u, m.group(1)))
        # description
        m_desc = re.search(r'<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']+)["\']', body, re.I)
        desc = m_desc.group(1) if m_desc else None
        extra = {"category": d.get("category")}
        rec = build_record("D.Watson", u, name=name, images=list(dict.fromkeys(imgs))[:6],
            price=price, description=desc, extra=extra)
        save_record("D.Watson", seq, rec)
        processed.append(u); seq += 1
        if seq % 25 == 0:
            log(f"DWatson progress: {seq} saved")
            cp.setdefault("D.Watson", {}).update({"done": done, "processed": processed, **state})
            save_checkpoint(cp)
    cp.setdefault("D.Watson", {}).update({"done": done, "processed": processed, **state})
    save_checkpoint(cp)
    return f"D.Watson done: {len(processed)} processed (discovered {len(done)})"

ADAPTERS = {
    "DVAGO": collect_dvago, "Servaid": collect_servaid, "Dawaai": collect_dawaai,
    "Ailaaj": collect_ailaaj, "Healthwire": collect_healthwire, "Medlife": collect_medlife,
    "Mr.Medicine": collect_mrmedicine, "D.Watson": collect_dwatson,
}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--source", required=True)
    ap.add_argument("--limit", type=int, default=100)
    ap.add_argument("--start", type=int, default=0)
    ap.add_argument("--reset", action="store_true")
    args = ap.parse_args()
    if args.source not in ADAPTERS:
        print(f"Unknown source: {args.source}"); sys.exit(1)
    if args.reset:
        cp = load_checkpoint()
        cp.pop(args.source, None)
        save_checkpoint(cp)
        print(f"Reset checkpoint for {args.source}")
    os.makedirs(RAW_DIR, exist_ok=True)
    result = ADAPTERS[args.source](args.limit, args.start)
    log(result)

if __name__ == "__main__":
    main()
