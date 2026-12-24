import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { calculateCartTotals } from '../utils/calculations';
import { formatPrice } from '../utils/formatters';
import { EmptyState } from '../components/StatusView/StatusView';
import styles from './CartPage.module.css';

export function CartPage() {
  const { items, updateQuantity, removeFromCart, clearCart } = useCart();

  const totals = useMemo(() => calculateCartTotals(items), [items]);

  const handleImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = '/placeholder.svg';
  };

  if (items.length === 0) {
    return (
      <section>
        <h1>Корзина покупок</h1>
        <EmptyState text="Ваша корзина пока пуста. Перейдите в каталог, чтобы добавить товары." />
        <p style={{ textAlign: 'center' }}>
          <Link to="/" style={{ color: 'var(--accent)', fontWeight: 600 }}>
            Перейти в каталог →
          </Link>
        </p>
      </section>
    );
  }

  return (
    <section>
      <div className={styles.header}>
        <h1 className={styles.title}>Корзина покупок</h1>
        <button type="button" className={styles.clearBtn} onClick={clearCart}>
          Очистить корзину
        </button>
      </div>

      <div className={styles.wrapper}>
        <div className={styles.list}>
          {items.map((item) => (
            <article key={item.productId} className={styles.item}>
              <div className={styles.itemInfo}>
                <img
                  src={item.image}
                  alt={item.title}
                  className={styles.thumb}
                  onError={handleImgError}
                />
                <div>
                  <h2 className={styles.itemTitle}>{item.title}</h2>
                  <p className={styles.itemPrice}>
                    {formatPrice(item.price)} × {item.quantity} шт. ={' '}
                    <strong>{formatPrice(item.price * item.quantity)}</strong>
                  </p>
                </div>
              </div>

              <div className={styles.controls}>
                <button
                  type="button"
                  className={styles.qtyBtn}
                  aria-label="Уменьшить количество"
                  onClick={() => updateQuantity(item.productId, -1)}
                >
                  −
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  className={styles.qtyBtn}
                  aria-label="Увеличить количество"
                  onClick={() => updateQuantity(item.productId, 1)}
                >
                  +
                </button>
                <button
                  type="button"
                  className={styles.removeBtn}
                  onClick={() => removeFromCart(item.productId)}
                >
                  Удалить
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className={styles.summary} aria-label="Итоговый расчёт">
          <h2 className={styles.summaryTitle}>Итого по заказу</h2>
          <div className={styles.summaryRow}>
            <span>Товары ({totals.totalCount} шт.):</span>
            <span>{formatPrice(totals.subtotal)}</span>
          </div>
          <div className={`${styles.summaryRow} ${styles.discount}`}>
            <span>Скидка (10% от 15 000 ₽):</span>
            <span>−{formatPrice(totals.discountAmount)}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>В том числе НДС (20%):</span>
            <span>{formatPrice(totals.vatAmount)}</span>
          </div>
          <div className={styles.totalRow}>
            <span>К оплате:</span>
            <span>{formatPrice(totals.total)}</span>
          </div>

          <Link to="/checkout" className={styles.checkoutBtn}>
            Перейти к оформлению
          </Link>
        </aside>
      </div>
    </section>
  );
}
