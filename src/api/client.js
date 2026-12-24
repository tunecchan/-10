const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://dummyjson.com';

function normalizeProduct(item) {
  return {
    id: item.id,
    title: item.title,
    category: item.category,
    price: Math.round(item.price * 90),
    inStock: item.stock > 0,
    rating: item.rating,
    image: item.thumbnail || '/placeholder.svg',
    description: item.description,
  };
}

export async function fetchProducts({ query = '', signal } = {}) {
  const trimmed = query.trim();
  const endpoint = trimmed
    ? `${BASE_URL}/products/search?q=${encodeURIComponent(trimmed)}&limit=30`
    : `${BASE_URL}/products?limit=30`;

  const response = await fetch(endpoint, { signal });
  if (!response.ok) {
    throw new Error(`Ошибка загрузки каталога (${response.status})`);
  }

  const data = await response.json();
  return (data.products || []).map(normalizeProduct);
}

export async function fetchProductById(id, { signal } = {}) {
  const response = await fetch(`${BASE_URL}/products/${encodeURIComponent(id)}`, { signal });
  if (!response.ok) {
    throw new Error('Товар не найден или недоступен');
  }

  const data = await response.json();
  return normalizeProduct(data);
}
