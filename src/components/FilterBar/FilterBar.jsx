import styles from './FilterBar.module.css';

export function FilterBar({
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
  onlyInStock,
  onOnlyInStockChange,
  priceError,
  onReset,
}) {
  return (
    <aside className={styles.panel} aria-label="Поиск и фильтры">
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="search-input" className={styles.label}>
            Поиск товара
          </label>
          <input
            id="search-input"
            type="search"
            className={styles.input}
            placeholder="Например: phone, laptop..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="category-select" className={styles.label}>
            Категория
          </label>
          <select
            id="category-select"
            className={styles.input}
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            <option value="all">Все категории</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="min-price" className={styles.label}>
            Цена от (₽)
          </label>
          <input
            id="min-price"
            type="number"
            min="0"
            className={`${styles.input} ${priceError ? styles.inputInvalid : ''}`}
            placeholder="0"
            value={minPrice}
            onChange={(e) => onMinPriceChange(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="max-price" className={styles.label}>
            Цена до (₽)
          </label>
          <input
            id="max-price"
            type="number"
            min="0"
            className={`${styles.input} ${priceError ? styles.inputInvalid : ''}`}
            placeholder="200000"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(e.target.value)}
          />
        </div>

        <label className={styles.checkboxLabel}>
          <input
            type="checkbox"
            checked={onlyInStock}
            onChange={(e) => onOnlyInStockChange(e.target.checked)}
          />
          Только в наличии
        </label>

        <button type="button" className={styles.resetBtn} onClick={onReset}>
          Сбросить
        </button>
      </div>

      {priceError && (
        <p className={styles.errorText} role="alert">
          {priceError}
        </p>
      )}
    </aside>
  );
}
