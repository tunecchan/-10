import { useEffect, useMemo, useState } from 'react';
import { fetchProducts } from '../api/client';
import { useDebounce } from '../hooks/useDebounce';
import { validatePriceRange } from '../utils/validators';
import { useCart } from '../context/CartContext';
import { FilterBar } from '../components/FilterBar/FilterBar';
import { ProductCard } from '../components/ProductCard/ProductCard';
import { Loader, ErrorState, EmptyState } from '../components/StatusView/StatusView';
import styles from './HomePage.module.css';

export function HomePage() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [onlyInStock, setOnlyInStock] = useState(false);

  const debouncedQuery = useDebounce(searchQuery.trim(), 300);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    setError('');

    fetchProducts({ query: debouncedQuery, signal: controller.signal })
      .then((items) => {
        setProducts(items);
        setStatus('success');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Не удалось загрузить товары');
        setStatus('error');
      });

    return () => controller.abort();
  }, [debouncedQuery, reloadKey]);

  const categories = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.category)));
  }, [products]);

  const priceError = useMemo(() => {
    return validatePriceRange(minPrice, maxPrice);
  }, [minPrice, maxPrice]);

  const filteredProducts = useMemo(() => {
    if (priceError) return [];
    const min = minPrice === '' ? null : Number(minPrice);
    const max = maxPrice === '' ? null : Number(maxPrice);

    return products.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (onlyInStock && !item.inStock) return false;
      if (min !== null && item.price < min) return false;
      if (max !== null && item.price > max) return false;
      return true;
    });
  }, [products, selectedCategory, onlyInStock, minPrice, maxPrice, priceError]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setMinPrice('');
    setMaxPrice('');
    setOnlyInStock(false);
  };

  return (
    <section>
      <div className={styles.header}>
        <h1 className={styles.title}>Каталог товаров</h1>
        {status === 'success' && (
          <span className={styles.count}>Найдено: {filteredProducts.length}</span>
        )}
      </div>

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        minPrice={minPrice}
        maxPrice={maxPrice}
        onMinPriceChange={setMinPrice}
        onMaxPriceChange={setMaxPrice}
        onlyInStock={onlyInStock}
        onOnlyInStockChange={setOnlyInStock}
        priceError={priceError}
        onReset={handleResetFilters}
      />

      {status === 'loading' && <Loader text="Загрузка каталога..." />}

      {status === 'error' && (
        <ErrorState
          message={error}
          onRetry={() => setReloadKey((prev) => prev + 1)}
        />
      )}

      {status === 'success' && filteredProducts.length === 0 && (
        <EmptyState text="Товары по заданным параметрам не найдены" />
      )}

      {status === 'success' && filteredProducts.length > 0 && (
        <div className={styles.grid}>
          {filteredProducts.map((product) => (
            <div key={product.id} className={styles.gridItem}>
              <ProductCard
                product={product}
                actionSlot={
                  <button
                    type="button"
                    disabled={!product.inStock}
                    onClick={() => addToCart(product)}
                    style={{
                      padding: '7px 12px',
                      border: 'none',
                      borderRadius: '8px',
                      backgroundColor: product.inStock ? 'var(--accent)' : 'var(--border)',
                      color: product.inStock ? '#ffffff' : 'var(--text-muted)',
                      cursor: product.inStock ? 'pointer' : 'not-allowed',
                      fontWeight: 500,
                    }}
                  >
                    {product.inStock ? 'В корзину' : 'Нет'}
                  </button>
                }
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
