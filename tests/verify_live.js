// tests/verify_live.js
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

async function verify() {
  console.log('Testing live site: https://medicalstore.web.app/ ...');
  const resHtml = await fetch('https://medicalstore.web.app/');
  console.log('HTML status:', resHtml.status);
  const html = await resHtml.text();
  console.log('HTML size:', html.length, 'bytes');
  console.log('Has WhatsApp (+923074647635):', html.includes('923074647635'));

  console.log('\nTesting live catalog: https://medicalstore.web.app/data/products.json ...');
  const resJson = await fetch('https://medicalstore.web.app/data/products.json');
  console.log('products.json status:', resJson.status);
  const catalog = await resJson.json();
  console.log('Live catalog item count:', catalog.length);
  console.log('Sample item 1:', catalog[0].name, 'PKR', catalog[0].price);
  console.log('Sample item 67:', catalog[catalog.length - 1].name, 'PKR', catalog[catalog.length - 1].price);
}

verify().catch(e => console.error(e));
