// scripts/catalog_collector/collect_competitors.js
// Permitted ethical product collector for Pakistani online pharmacies
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const fs = require('fs');
const path = require('path');

const BASE_DIR = path.resolve(__dirname, '..', '..');
const RAW_DIR = path.join(BASE_DIR, 'data', 'raw');
const LOG_DIR = path.join(BASE_DIR, 'logs');

if (!fs.existsSync(RAW_DIR)) fs.mkdirSync(RAW_DIR, { recursive: true });
if (!fs.existsSync(LOG_DIR)) fs.mkdirSync(LOG_DIR, { recursive: true });

const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36 (Research & Benchmark; Pakistan Online Medical Store)',
  'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,application/json;q=0.8,*/*;q=0.7',
  'Accept-Language': 'en-US,en;q=0.9'
};

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

async function fetchWithRetry(url, maxRetries = 2, waitMs = 1200) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      await delay(waitMs);
      const res = await fetch(url, { headers: HEADERS });
      if (!res.ok) {
        if (res.status === 404) return { status: 404, text: '' };
        throw new Error(`HTTP ${res.status}`);
      }
      const text = await res.text();
      return { status: res.status, text };
    } catch (err) {
      if (attempt === maxRetries) {
        return { status: 0, error: err.message };
      }
      await delay(2000);
    }
  }
}

function extractJsonLd(html) {
  const results = [];
  const regex = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    try {
      const parsed = JSON.parse(match[1].trim());
      if (Array.isArray(parsed)) results.push(...parsed);
      else results.push(parsed);
    } catch (e) {
      // ignore malformed JSON-LD
    }
  }
  return results;
}

function findProductInJsonLd(ldArray) {
  for (const item of ldArray) {
    if (!item) continue;
    if (item['@type'] === 'Product' || (Array.isArray(item['@type']) && item['@type'].includes('Product'))) {
      return item;
    }
    if (Array.isArray(item['@graph'])) {
      for (const node of item['@graph']) {
        if (node['@type'] === 'Product') return node;
      }
    }
  }
  return null;
}

// Extract OpenGraph meta tags as fallback
function extractMeta(html) {
  const meta = {};
  const titleM = html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i) ||
                 html.match(/<title[^>]*>([^<]+)<\/title>/i);
  if (titleM) meta.title = titleM[1].trim();

  const imgM = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
  if (imgM) meta.image = imgM[1].trim();

  const descM = html.match(/<meta[^>]+(?:name|property)=["'](?:og:)?description["'][^>]+content=["']([^"']+)["']/i);
  if (descM) meta.description = descM[1].trim();

  return meta;
}

async function collectTargetProducts(productList) {
  console.log(`Starting collection for ${productList.length} targeted pharmaceutical SKUs...`);
  const collected = [];

  for (let i = 0; i < productList.length; i++) {
    const item = productList[i];
    console.log(`[${i + 1}/${productList.length}] Fetching ${item.name} (${item.source})...`);
    
    const resp = await fetchWithRetry(item.url, 2, 1000);
    if (resp.status !== 200 || !resp.text) {
      console.log(`  Failed to fetch ${item.url}: status ${resp.status} ${resp.error || ''}`);
      collected.push({
        source: item.source,
        source_url: item.url,
        name: item.name,
        target_id: item.id,
        category: item.category,
        brand: item.brand,
        manufacturer: item.manufacturer,
        fetch_status: 'failed',
        error: resp.error || `HTTP ${resp.status}`
      });
      continue;
    }

    const jsonLd = extractJsonLd(resp.text);
    const prodNode = findProductInJsonLd(jsonLd);
    const meta = extractMeta(resp.text);

    let price = null;
    let availability = 'InStock';
    let rawImages = [];
    let rawDescription = meta.description || '';

    if (prodNode) {
      if (prodNode.offers) {
        const off = Array.isArray(prodNode.offers) ? prodNode.offers[0] : prodNode.offers;
        if (off) {
          price = off.price ? parseFloat(String(off.price).replace(/[^0-9.]/g, '')) : null;
          if (off.availability) availability = off.availability.includes('InStock') ? 'InStock' : 'OutOfStock';
        }
      }
      if (prodNode.image) {
        if (Array.isArray(prodNode.image)) rawImages = prodNode.image;
        else if (typeof prodNode.image === 'string') rawImages = [prodNode.image];
        else if (prodNode.image.url) rawImages = [prodNode.image.url];
      }
      if (prodNode.description) rawDescription = prodNode.description;
    }

    if (rawImages.length === 0 && meta.image) {
      rawImages.push(meta.image);
    }

    const record = {
      source: item.source,
      source_url: item.url,
      target_id: item.id,
      name: item.name,
      extracted_name: (prodNode && prodNode.name) || meta.title || item.name,
      brand: item.brand || (prodNode && prodNode.brand && prodNode.brand.name) || 'Generic',
      manufacturer: item.manufacturer || item.brand,
      category: item.category,
      subcategory: item.subcategory,
      dosage_form: item.dosage_form,
      strength: item.strength,
      pack_size: item.pack_size,
      prescription_status: item.prescription_status,
      price: price || item.benchmark_price,
      currency: 'PKR',
      availability,
      raw_images: rawImages,
      raw_description: rawDescription,
      scraped_at: new Date().toISOString()
    };

    collected.push(record);

    // Save individual raw file
    const srcDir = path.join(RAW_DIR, item.source);
    if (!fs.existsSync(srcDir)) fs.mkdirSync(srcDir, { recursive: true });
    const fileName = `${String(i + 1).padStart(4, '0')}_${item.id}.json`;
    fs.writeFileSync(path.join(srcDir, fileName), JSON.stringify(record, null, 2), 'utf8');
  }

  const outSummary = path.join(RAW_DIR, 'batch_collected_summary.json');
  fs.writeFileSync(outSummary, JSON.stringify(collected, null, 2), 'utf8');
  console.log(`Saved batch collection summary (${collected.length} items) to ${outSummary}`);
  return collected;
}

module.exports = { collectTargetProducts };
