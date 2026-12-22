export default async function handler(req, res) {
  try {
    const r = await fetch('https://montone.ae/products.json?limit=250', { headers: { 'User-Agent': 'montone-site' } });
    if (!r.ok) throw new Error('Shopify ' + r.status);
    const d = await r.json();
    const products = (d.products || []).map(p => {
      const v = p.variants[0] || {};
      return { h: p.handle, v: v.id, p: v.price, a: v.available !== false, sku: v.sku || '', i: (p.images || []).map(x => x.src) };
    });
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=3600');
    return res.status(200).json({ products });
  } catch (e) {
    return res.status(502).json({ error: 'Could not load products' });
  }
}
