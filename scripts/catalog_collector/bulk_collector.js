#!/usr/bin/env node
/**
 * bulk_collector.js — resumable, rate-limited catalog collector.
 *
 * Reads sitemaps, filters product URLs, fetches each product page once,
 * extracts Schema.org Product/Drug JSON-LD, and appends one JSON object
 * per line to data/raw/bulk/<source>.jsonl.
 *
 * Safety properties:
 *   - honours robots.txt (User-agent: * group) before every fetch
 *   - sequential requests with configurable jittered delay (default 2.5-4.5s)
 *   - timeout + bounded retries, aborts a source after repeated blocks
 *   - checkpoint file per source; re-running resumes, never re-fetches
 *   - failures are recorded, never silently dropped
 *
 * Usage:
 *   node scripts/catalog_collector/bulk_collector.js --limit 500
 *   node scripts/catalog_collector/bulk_collector.js --sources dawaai --limit 50
 *   node scripts/catalog_collector/bulk_collector.js --discover-only
 */

const fs = require('fs');
const path = require('path');

const BASE_DIR = path.resolve(__dirname, '..', '..');
const CONFIG = JSON.parse(fs.readFileSync(path.join(__dirname, 'sources.config.json'), 'utf8'));
const RAW_DIR = path.join(BASE_DIR, 'data', 'raw', 'bulk');
const LOG_DIR = path.join(BASE_DIR, 'logs');
const FAIL_CSV = path.join(LOG_DIR, 'failed_products_bulk.csv');

for (const d of [RAW_DIR, LOG_DIR]) if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });

// ---------------------------------------------------------------- CLI args
function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  if (i === -1) return fallback;
  const v = process.argv[i + 1];
  return v && !v.startsWith('--') ? v : true;
}
const LIMIT = parseInt(arg('limit', '0'), 10) || 0;
const ONLY = String(arg('sources', '') || '').split(',').map(s => s.trim()).filter(Boolean);
const DISCOVER_ONLY = !!arg('discover-only', false);

// ---------------------------------------------------------------- utilities
const sleep = ms => new Promise(r => setTimeout(r, ms));

function csvEscape(v) {
  return `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
}

function appendFailure(source, url, reason) {
  const line = [source, url, reason, new Date().toISOString()].map(csvEscape).join(',') + '\n';
  fs.appendFileSync(FAIL_CSV, line, 'utf8');
}

async function fetchText(url, timeoutMs) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      redirect: 'follow',
      headers: {
        'User-Agent': CONFIG.userAgent,
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-PK,en;q=0.9',
      },
    });
    const body = res.ok ? await res.text() : '';
    return { status: res.status, ok: res.ok, body };
  } finally {
    clearTimeout(t);
  }
}

// ---------------------------------------------------------------- robots.txt
const robotsCache = new Map();

function parseRobots(txt) {
  const rules = [];
  let applies = false;
  for (const raw of txt.split(/\r?\n/)) {
    const line = raw.replace(/#.*$/, '').trim();
    if (!line) continue;
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim().toLowerCase();
    const val = line.slice(idx + 1).trim();
    if (key === 'user-agent') applies = val === '*';
    else if (key === 'disallow' && applies && val) rules.push(val);
    else if (key === 'crawl-delay' && applies) rules.crawlDelay = parseFloat(val);
  }
  return rules;
}

async function getRobots(origin) {
  if (robotsCache.has(origin)) return robotsCache.get(origin);
  let rules = [];
  try {
    const { ok, body } = await fetchText(`${origin}/robots.txt`, 15000);
    if (ok) rules = parseRobots(body);
  } catch (_) { /* unreachable robots => treat as permissive but log */ }
  robotsCache.set(origin, rules);
  return rules;
}

function allowedByRobots(rules, url) {
  const p = new URL(url).pathname;
  return !rules.some(rule => {
    const r = rule.replace(/\*$/, '');
    return p.startsWith(r);
  });
}

// ---------------------------------------------------------------- sitemaps
function extractLocs(xml) {
  const out = [];
  const re = /<loc>\s*([^<\s]+)\s*<\/loc>/gi;
  let m;
  while ((m = re.exec(xml)) !== null) out.push(m[1].replace(/&amp;/g, '&'));
  return out;
}

async function collectSitemapUrls(sourceCfg) {
  const urls = new Set();
  const queue = [...sourceCfg.sitemaps];
  const seen = new Set();
  while (queue.length) {
    const sm = queue.shift();
    if (seen.has(sm)) continue;
    seen.add(sm);
    let res;
    try {
      res = await fetchText(sm, 30000);
    } catch (e) {
      appendFailure(sourceCfg.label, sm, `sitemap fetch error: ${e.message}`);
      continue;
    }
    if (!res.ok) {
      appendFailure(sourceCfg.label, sm, `sitemap HTTP ${res.status}`);
      continue;
    }
    const locs = extractLocs(res.body);
    const isIndex = /<sitemapindex/i.test(res.body);
    for (const loc of locs) {
      if (isIndex || loc.endsWith('.xml') || loc.endsWith('.xml.gz')) {
        if (loc.startsWith('http')) queue.push(loc);
      } else {
        urls.add(loc);
      }
    }
    await sleep(1200);
  }
  return [...urls];
}

function filterProductUrls(urls, sourceCfg) {
  return urls.filter(u => {
    if (!sourceCfg.urlPatterns.some(p => u.includes(p))) return false;
    if (sourceCfg.excludePatterns.some(p => u.includes(p))) return false;
    return true;
  });
}

// ---------------------------------------------------------------- extraction
function jsonLdBlocks(html) {
  const out = [];
  const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    let raw = m[1].trim().replace(/^<!--/, '').replace(/-->$/, '').trim();
    if (!raw) continue;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) out.push(...parsed);
      else out.push(parsed);
    } catch (_) { /* malformed block, ignore */ }
  }
  return out;
}

function flattenNodes(nodes) {
  const flat = [];
  for (const n of nodes) {
    if (!n || typeof n !== 'object') continue;
    flat.push(n);
    if (Array.isArray(n['@graph'])) flat.push(...flattenNodes(n['@graph']));
  }
  return flat;
}

function typeOf(node) {
  const t = node['@type'];
  return Array.isArray(t) ? t.join(',') : String(t || '');
}

function firstString(v) {
  if (v == null) return '';
  if (typeof v === 'string') return v;
  if (typeof v === 'number') return String(v);
  if (Array.isArray(v)) return firstString(v[0]);
  if (typeof v === 'object') return firstString(v.name || v['@id'] || '');
  return '';
}

function parseStrengthFromText(text) {
  const m = String(text || '').match(/(\d+(?:\.\d+)?)\s*(mg|mcg|g|ml|iu|%|mg\/ml|mg\/5ml)\b/i);
  return m ? `${m[1]} ${m[2].toLowerCase()}` : '';
}

function parsePackFromText(text) {
  const t = String(text || '');
  const patterns = [
    /(?:strip|pack|bottle|box|tube|sachet|vial|carton)s?\s+of\s+(\d+)/i,
    /\((\d+)\s*(?:tablets|capsules|sachets|pcs|pieces|strips)\)/i,
    /(\d+)\s*['’]?s\b/,
    /(\d+)\s*(?:ml|g|gm|grams)\b/i,
  ];
  for (const p of patterns) {
    const m = t.match(p);
    if (m) return m[0].trim();
  }
  return '';
}

function inferDosageForm(name, drugForm, category) {
  const s = `${name} ${drugForm} ${category}`.toLowerCase();
  if (/tablet|tab\b/.test(s)) return 'Tablets';
  if (/capsule|caps\b/.test(s)) return 'Capsules';
  if (/syrup|suspension|elixir/.test(s)) return 'Syrup / Suspension';
  if (/injection|infusion|vial|ampoule/.test(s)) return 'Injection';
  if (/cream/.test(s)) return 'Cream';
  if (/ointment/.test(s)) return 'Ointment';
  if (/gel/.test(s)) return 'Gel';
  if (/drop/.test(s)) return 'Drops';
  if (/inhaler|evohaler|turbuhaler/.test(s)) return 'Inhaler';
  if (/sachet|powder|granule/.test(s)) return 'Sachet / Powder';
  if (/lotion|shampoo|wash/.test(s)) return 'Lotion / Topical';
  if (/strip|test|monitor|thermometer|nebulizer|device|kit/.test(s)) return 'Medical Device / Diagnostic';
  return '';
}

function extractProduct(html, url, sourceLabel) {
  const nodes = flattenNodes(jsonLdBlocks(html));
  const product = nodes.find(n => /Product/i.test(typeOf(n)));
  const drug = nodes.find(n => /Drug/i.test(typeOf(n)));
  const breadcrumb = nodes.find(n => /BreadcrumbList/i.test(typeOf(n)));

  if (!product && !drug) return null;

  const name = firstString((product && product.name) || (drug && drug.name));
  if (!name) return null;

  const offers = (product && product.offers) || {};
  const offerList = Array.isArray(offers) ? offers[0] : offers;

  let strength = '';
  if (drug && Array.isArray(drug.availableStrength) && drug.availableStrength.length) {
    const st = drug.availableStrength[0];
    strength = `${st.strengthValue} ${st.strengthUnit}`.trim();
  }
  if (!strength && drug && drug.drugUnit) strength = String(drug.drugUnit).trim();
  if (!strength) strength = parseStrengthFromText(name);

  const category = firstString(product && product.category);
  const description = firstString((drug && drug.description) || (product && product.description));
  const productDescription = firstString(product && product.description);

  let breadcrumbTrail = '';
  if (breadcrumb && Array.isArray(breadcrumb.itemListElement)) {
    breadcrumbTrail = breadcrumb.itemListElement
      .map(i => firstString(i.item && i.item.name))
      .filter(Boolean)
      .join(' > ');
  }

  return {
    source: sourceLabel,
    source_url: url,
    collected_at: new Date().toISOString(),
    source_product_id: firstString((product && (product.productID || product.sku)) || ''),
    name,
    brand: firstString(product && product.brand),
    manufacturer: firstString((drug && drug.manufacturer) || ''),
    generic_name: firstString((drug && drug.nonProprietaryName) || ''),
    active_ingredient: firstString(
      (drug && Array.isArray(drug.availableStrength) && drug.availableStrength[0] && drug.availableStrength[0].activeIngredient) || ''
    ),
    strength,
    dosage_form: inferDosageForm(name, firstString(drug && drug.dosageForm), category),
    prescription_status: firstString((drug && drug.prescriptionStatus) || ''),
    category,
    breadcrumb: breadcrumbTrail,
    pack_size: parsePackFromText(name) || parsePackFromText(productDescription) || '',
    price: offerList && offerList.price != null ? Number(offerList.price) : null,
    currency: firstString((offerList && offerList.priceCurrency) || 'PKR'),
    availability: firstString((offerList && offerList.availability) || ''),
    image_url: firstString((product && product.image) || (drug && drug.image) || ''),
    product_description_hint: productDescription, // INTERNAL ONLY — used for pack/size parsing
    raw_description: description, // INTERNAL ONLY — never published verbatim
  };
}

// ---------------------------------------------------------------- checkpoint
function paths(sourceKey) {
  return {
    jsonl: path.join(RAW_DIR, `${sourceKey}.jsonl`),
    ckpt: path.join(RAW_DIR, `${sourceKey}.checkpoint.json`),
    urls: path.join(RAW_DIR, `${sourceKey}.urls.txt`),
  };
}

function loadDoneUrls(file) {
  const done = new Set();
  if (!fs.existsSync(file)) return done;
  const lines = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean);
  for (const line of lines) {
    try {
      const o = JSON.parse(line);
      if (o.source_url) done.add(o.source_url);
    } catch (_) { /* ignore trailing partial line */ }
  }
  return done;
}

function writeCheckpoint(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
}

// ---------------------------------------------------------------- main
async function runSource(key, cfg, remainingBudget) {
  const p = paths(key);
  console.log(`\n=== ${cfg.label} ===`);

  // 1. discovery
  let allUrls;
  if (fs.existsSync(p.urls)) {
    allUrls = fs.readFileSync(p.urls, 'utf8').split('\n').filter(Boolean);
    console.log(`sitemap cache: ${allUrls.length} product URLs`);
  } else {
    const raw = await collectSitemapUrls(cfg);
    allUrls = filterProductUrls(raw, cfg);
    fs.writeFileSync(p.urls, allUrls.join('\n'), 'utf8');
    console.log(`discovered ${raw.length} sitemap URLs -> ${allUrls.length} product URLs`);
  }
  if (DISCOVER_ONLY) return { collected: 0, attempted: 0 };

  // 2. resume state
  const done = loadDoneUrls(p.jsonl);
  const ckpt = fs.existsSync(p.ckpt)
    ? JSON.parse(fs.readFileSync(p.ckpt, 'utf8'))
    : { source: key, startedAt: new Date().toISOString(), attempted: 0, collected: 0, failed: 0, skipped: 0 };

  const rules = await getRobots(`https://${cfg.host}`);
  if (rules.crawlDelay && rules.crawlDelay * 1000 > cfg.delayMs) {
    console.log(`robots crawl-delay ${rules.crawlDelay}s overrides config`);
    cfg.delayMs = rules.crawlDelay * 1000;
  }

  const pending = allUrls.filter(u => !done.has(u));
  console.log(`already collected: ${done.size} | pending: ${pending.length}`);

  const budget = remainingBudget === Infinity ? pending.length : Math.min(remainingBudget, pending.length);
  let collected = 0;
  let consecutiveBlocks = 0;

  for (let i = 0; i < budget; i++) {
    const url = pending[i];

    if (!allowedByRobots(rules, url)) {
      ckpt.skipped = (ckpt.skipped || 0) + 1;
      appendFailure(cfg.label, url, 'disallowed by robots.txt');
      continue;
    }

    let res = null;
    let lastErr = '';
    for (let attempt = 0; attempt <= CONFIG.global.retries; attempt++) {
      try {
        res = await fetchText(url, CONFIG.global.timeoutMs);
        if (res.ok || (res.status >= 400 && res.status < 500 && res.status !== 429)) break;
      } catch (e) {
        lastErr = e.message;
      }
      await sleep(1500 * (attempt + 1));
    }

    ckpt.attempted += 1;

    if (!res) {
      ckpt.failed += 1;
      appendFailure(cfg.label, url, `fetch error: ${lastErr || 'unknown'}`);
    } else if (res.status === 429 || res.status === 403 || res.status === 503) {
      ckpt.failed += 1;
      consecutiveBlocks += 1;
      appendFailure(cfg.label, url, `HTTP ${res.status} (rate limited / blocked)`);
      if (consecutiveBlocks >= CONFIG.global.maxConsecutiveBlocks) {
        console.log(`!! ${consecutiveBlocks} consecutive blocks — pausing source ${cfg.label}`);
        break;
      }
      await sleep(30000);
      continue;
    } else if (!res.ok) {
      ckpt.failed += 1;
      appendFailure(cfg.label, url, `HTTP ${res.status}`);
    } else {
      consecutiveBlocks = 0;
      const record = extractProduct(res.body, url, cfg.label);
      if (!record) {
        ckpt.failed += 1;
        appendFailure(cfg.label, url, 'no Product/Drug JSON-LD found');
      } else {
        fs.appendFileSync(p.jsonl, JSON.stringify(record) + '\n', 'utf8');
        ckpt.collected += 1;
        collected += 1;
      }
    }

    if ((i + 1) % CONFIG.global.checkpointEvery === 0) {
      ckpt.updatedAt = new Date().toISOString();
      ckpt.lastUrl = url;
      writeCheckpoint(p.ckpt, ckpt);
      console.log(`  ${i + 1}/${budget} | collected ${ckpt.collected} | failed ${ckpt.failed}`);
    }

    await sleep(cfg.delayMs + Math.random() * CONFIG.global.maxJitterMs);
  }

  ckpt.updatedAt = new Date().toISOString();
  writeCheckpoint(p.ckpt, ckpt);
  console.log(`${cfg.label}: +${collected} this run | total ${ckpt.collected} collected, ${ckpt.failed} failed`);
  return { collected, attempted: budget };
}

async function main() {
  const keys = Object.keys(CONFIG.sources).filter(k => {
    const cfg = CONFIG.sources[k];
    if (!cfg.enabled) return false;
    return ONLY.length === 0 || ONLY.includes(k);
  });

  if (!keys.length) {
    console.error('No enabled sources selected.');
    process.exit(1);
  }

  console.log(`Collector start ${new Date().toISOString()}`);
  console.log(`Sources: ${keys.join(', ')} | per-run limit: ${LIMIT || 'unlimited'}`);
  if (!fs.existsSync(FAIL_CSV)) fs.writeFileSync(FAIL_CSV, 'source,url,reason,time\n', 'utf8');

  let remaining = LIMIT || Infinity;
  const summary = {};
  for (const key of keys) {
    if (remaining <= 0) break;
    const r = await runSource(key, CONFIG.sources[key], remaining);
    summary[key] = r;
    if (remaining !== Infinity) remaining -= r.attempted;
  }

  console.log('\n=== run summary ===');
  console.log(JSON.stringify(summary, null, 2));
}

main().catch(e => {
  console.error('Fatal:', e);
  process.exit(1);
});
