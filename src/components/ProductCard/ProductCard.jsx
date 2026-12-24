import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/formatters';
import styles from './ProductCard.module.css';

export function ProductCard({ product, actionSlot }) {
  const handleImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = '/placeholder.svg';
  };

  return (
    <article className={styles.card}>
      <Link
        to={`/product/${product.id}`}
        state={{ product, from: '/' }}
        className={styles.imageWrap}
      >
        <img
          src={product.image}
          alt={product.title}
          className={styles.image}
          onError={handleImgError}
        />
      </Link>

      <div className={styles.body}>
        <span className={styles.category}>{product.category}</span>
        <h2 className={styles.title}>
          <Link to={`/product/${product.id}`} state={{ product, from: '/' }}>
            {product.title}
          </Link>
        </h2>

        <div className={styles.meta}>
          <span>★ {product.rating}</span>
          <span className={product.inStock ? styles.inStock : styles.outOfStock}>
            {product.inStock ? 'В наличии' : 'Нет в наличии'}
          </span>
        </div>

        <div className={styles.footer}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          {actionSlot || (
            <Link
              to={`/product/${product.id}`}
              state={{ product, from: '/' }}
              className={styles.detailsBtn}
            >
              Подробнее
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
