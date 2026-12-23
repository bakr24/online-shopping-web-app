const makePlaceholder = (label) => {
  const safe = String(label || 'Item').slice(0, 18).replace(/[<>&"]/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"><rect width="400" height="240" fill="#ece3d2"/><rect x="18" y="18" width="364" height="204" rx="12" fill="#fffdf8" stroke="#d8cbb8" stroke-width="2"/><text x="200" y="128" text-anchor="middle" font-family="Georgia, serif" font-size="24" fill="#b4532a">${safe}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const PRODUCT_IMAGES = {
  laptop: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=75',
  mouse: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=75',
  keyboard: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=75',
  headphones: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=75',
  monitor: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=75'
};

export function getProductImage(itemName = '') {
  const key = itemName.trim().toLowerCase();
  return PRODUCT_IMAGES[key] || makePlaceholder(itemName);
}

export function getFallbackImage(itemName = '') {
  return makePlaceholder(itemName);
}