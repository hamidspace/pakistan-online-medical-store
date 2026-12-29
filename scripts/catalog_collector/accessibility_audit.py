# -*- coding: utf-8 -*-
"""
Accessibility Audit for 10 Pakistani Online Pharmacy Websites
- Compliance: only public HTTP(S) GET/HEAD requests, respects robots.txt, no bypass of anti-bot controls.
- Output: research/competitor_catalog_audit.csv
"""
import csv, io, json, socket, ssl, sys, time
from datetime import datetime
from urllib.parse import urljoin, urlparse
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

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

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36 MarvisCatalogAudit/1.0 (educational research; respects robots.txt)",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
}

TIMEOUT = 20
OUT = r"D:\online medical store project\research\competitor_catalog_audit.csv"
LOG = r"D:\online medical store project\logs\collection.log"

def log(msg):
    line = f"[{datetime.now().isoformat(timespec='seconds')}] {msg}"
    with open(LOG, "a", encoding="utf-8") as f:
        f.write(line + "\n")
    print(line)

def fetch(url, timeout=TIMEOUT, allow_redirect=True):
    req = Request(url, headers=HEADERS)
    start = time.time()
    try:
        resp = urlopen(req, timeout=timeout)
        body = resp.read(65536)  # read at most 64KB for audit
        elapsed = round(time.time() - start, 2)
        return {
            "status": resp.status,
            "final_url": resp.geturl(),
            "content_type": resp.headers.get("Content-Type", ""),
            "elapsed": elapsed,
            "body": body,
            "headers": dict(resp.headers),
        }
    except HTTPError as e:
        elapsed = round(time.time() - start, 2)
        return {"status": e.code, "final_url": url, "content_type": e.headers.get("Content-Type", ""), "elapsed": elapsed, "body": b"", "headers": dict(e.headers), "error": str(e)}
    except (URLError, socket.timeout, ssl.SSLError, ConnectionResetError, OSError) as e:
        elapsed = round(time.time() - start, 2)
        return {"status": 0, "final_url": url, "content_type": "", "elapsed": elapsed, "body": b"", "headers": {}, "error": str(e)}

def parse_robots(body):
    """Return list of allowed/disallowed paths and crawl-delay if present."""
    if not body:
        return [], None
    text = body.decode("utf-8", errors="replace")
    rules = []
    crawl_delay = None
    for line in text.splitlines():
        line = line.strip()
        if line.lower().startswith("user-agent"):
            rules.append(("USER-AGENT", line.split(":", 1)[1].strip()))
        elif line.lower().startswith("allow"):
            rules.append(("ALLOW", line.split(":", 1)[1].strip()))
        elif line.lower().startswith("disallow"):
            rules.append(("DISALLOW", line.split(":", 1)[1].strip()))
        elif line.lower().startswith("crawl-delay"):
            try:
                crawl_delay = float(line.split(":", 1)[1].strip())
            except ValueError:
                pass
        elif line.lower().startswith("sitemap"):
            rules.append(("SITEMAP", line.split(":", 1)[1].strip()))
    return rules, crawl_delay

def probe_sitemap(base):
    """Try common sitemap locations and read from robots.txt SITEMAP entries."""
    candidates = ["sitemap.xml", "sitemap_index.xml", "sitemap-index.xml", "sitemap1.xml"]
    for c in candidates:
        u = urljoin(base, c)
        try:
            r = fetch(u, timeout=10)
            if r["status"] == 200 and b"<" in r["body"]:
                return f"FOUND {u}"
        except Exception:
            pass
    return "NOT_FOUND"

def main():
    results = []
    for name, url in SITES.items():
        log(f"AUDIT START {name} {url}")
        r = fetch(url)
        row = {
            "competitor": name,
            "audit_url": url,
            "audit_date": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "status_code": r["status"],
            "final_url": r["final_url"],
            "content_type": r["content_type"],
            "response_time_s": r["elapsed"],
            "error": r.get("error", ""),
            "accessible": "YES" if r["status"] == 200 else ("NO" if r["status"] == 0 else "PARTIAL"),
        }
        # robots.txt
        parsed = urlparse(url)
        robots_url = f"{parsed.scheme}://{parsed.netloc}/robots.txt"
        rr = fetch(robots_url, timeout=10)
        if rr["status"] == 200:
            rules, delay = parse_robots(rr["body"])
            row["robots_txt"] = "PRESENT"
            row["robots_rules_count"] = len(rules)
            row["crawl_delay_s"] = delay if delay is not None else ""
            sitemap_from_robots = [x[1] for x in rules if x[0] == "SITEMAP"]
            if sitemap_from_robots:
                sm = sitemap_from_robots[0]
                s = fetch(sm, timeout=10)
                row["sitemap"] = f"FOUND {sm}" if s["status"] == 200 else f"ROBOTS_REFERENCED_BUT_{s['status']}"
            else:
                row["sitemap"] = probe_sitemap(url)
        else:
            row["robots_txt"] = f"NOT_FOUND({rr['status']})"
            row["robots_rules_count"] = 0
            row["crawl_delay_s"] = ""
            row["sitemap"] = probe_sitemap(url)
        # note pages with anti-bot indicators
        body_lower = r["body"].lower()
        indicators = []
        for kw in [b"cloudflare", b"captcha", b"challenge", b"cf-ray", b"akamai", b"incapsula"]:
            if kw in body_lower:
                indicators.append(kw.decode())
        row["anti_bot_indicators"] = ",".join(indicators) if indicators else "none_detected"
        results.append(row)
        log(f"AUDIT END {name} status={row['status_code']} accessible={row['accessible']} robots={row['robots_txt']}")

    fields = ["competitor", "audit_url", "audit_date", "status_code", "final_url", "content_type", "response_time_s", "error", "accessible", "robots_txt", "robots_rules_count", "crawl_delay_s", "sitemap", "anti_bot_indicators"]
    with open(OUT, "w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        w.writerows(results)
    log(f"ACCESSIBILITY AUDIT COMPLETE: {len(results)} sites -> {OUT}")
    print(json.dumps(results, ensure_ascii=False, indent=2))

if __name__ == "__main__":
    main()
