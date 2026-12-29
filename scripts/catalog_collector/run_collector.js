// scripts/catalog_collector/run_collector.js
const fs = require('fs');
const path = require('path');
const { collectTargetProducts } = require('./collect_competitors');

async function main() {
  const seedFile = path.join(__dirname, 'seed_products.json');
  if (!fs.existsSync(seedFile)) {
    console.error('Seed file not found:', seedFile);
    process.exit(1);
  }

  const seed = JSON.parse(fs.readFileSync(seedFile, 'utf8'));
  console.log(`Loaded ${seed.length} products to benchmark and scrape from competitor sources...`);
  
  const results = await collectTargetProducts(seed);
  console.log(`\nCollection completed. Total collected: ${results.length}`);
}

main().catch(err => {
  console.error('Fatal collection error:', err);
  process.exit(1);
});
