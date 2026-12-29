// scripts/catalog_exporter/sync_app_js.js
const fs = require('fs');
const path = require('path');

const appJsPath = path.resolve(__dirname, '..', '..', 'public', 'app.js');
const productsJsonPath = path.resolve(__dirname, '..', '..', 'public', 'data', 'products.json');

const products = JSON.parse(fs.readFileSync(productsJsonPath, 'utf8'));
let appJsContent = fs.readFileSync(appJsPath, 'utf8');

// Replace PRODUCTS array definition
const startMarker = 'let PRODUCTS = [';
const endMarker = '\n// App State';

const startIndex = appJsContent.indexOf(startMarker);
const endIndex = appJsContent.indexOf(endMarker);

if (startIndex === -1 || endIndex === -1) {
  console.error('Could not find PRODUCTS array markers in app.js');
  process.exit(1);
}

const formattedProducts = JSON.stringify(products, null, 2);
const newProductsDef = `let PRODUCTS = ${formattedProducts};\n\n// Async loader to keep catalog live\nfetch('/data/products.json')\n  .then(r => r.json())\n  .then(data => {\n    if (Array.isArray(data) && data.length > 0) {\n      PRODUCTS = data;\n      if (typeof renderProducts === 'function') renderProducts();\n    }\n  })\n  .catch(() => {});\n`;

appJsContent = appJsContent.slice(0, startIndex) + newProductsDef + appJsContent.slice(endIndex + 1);

fs.writeFileSync(appJsPath, appJsContent, 'utf8');
console.log(`Updated public/app.js with ${products.length} catalog products!`);
