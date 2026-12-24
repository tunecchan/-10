import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { calculateCartTotals } from '../utils/calculations';
import { formatPrice } from '../utils/formatters';
import { MAX_COMMENT_LENGTH, validateOrderForm } from '../utils/validators';
import styles from './CheckoutPage.module.css';

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  deliveryType: 'courier',
  address: '',
  comment: '',
};

export function CheckoutPage() {
  const { items, clearCart } = useCart();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const totals = useMemo(() => calculateCartTotals(items), [items]);
  const errors = useMemo(() => validateOrderForm(values), [values]);

  const isCommentOver = values.comment.length > MAX_COMMENT_LENGTH;

  const showError = (field) => {
    if (field === 'comment' && isCommentOver) return true;
    return Boolean(errors[field]) && (Boolean(touched[field]) || hasSubmitted);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setHasSubmitted(true);

    if (Object.keys(errors).length > 0 || items.length === 0) {
      return;
    }

    clearCart();
    setOrderSuccess(true);
  };

  if (orderSuccess) {
    return (
      <section className={styles.successBox} role="status">
        <h1>Заказ успешно оформлен!</h1>
        <p>Спасибо, {values.fullName}. Подтверждение отправлено на {values.email}.</p>
        <Link to="/" style={{ color: 'var(--accent)', fontWeight: 600 }}>
          Вернуться в каталог →
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Оформление заказа</h1>

      {items.length === 0 ? (
        <p>
          Корзина пуста. <Link to="/" style={{ color: 'var(--accent)' }}>Перейти в каталог</Link>
        </p>
      ) : (
        <div className={styles.wrapper}>
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="fullName" className={styles.label}>
                ФИО получателя *
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                className={`${styles.input} ${showError('fullName') ? styles.inputInvalid : ''}`}
                value={values.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={showError('fullName')}
                aria-describedby={showError('fullName') ? 'error-fullName' : undefined}
              />
              {showError('fullName') && (
                <p id="error-fullName" className={styles.errorText} role="alert">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="email" className={styles.label}>
                Email *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className={`${styles.input} ${showError('email') ? styles.inputInvalid : ''}`}
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={showError('email')}
                aria-describedby={showError('email') ? 'error-email' : undefined}
              />
              {showError('email') && (
                <p id="error-email" className={styles.errorText} role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="phone" className={styles.label}>
                Телефон *
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+7 (999) 123-45-67"
                className={`${styles.input} ${showError('phone') ? styles.inputInvalid : ''}`}
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={showError('phone')}
                aria-describedby={showError('phone') ? 'error-phone' : undefined}
              />
              {showError('phone') && (
                <p id="error-phone" className={styles.errorText} role="alert">
                  {errors.phone}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="deliveryType" className={styles.label}>
                Способ получения
              </label>
              <select
                id="deliveryType"
                name="deliveryType"
                className={styles.input}
                value={values.deliveryType}
                onChange={handleChange}
              >
                <option value="courier">Курьерская доставка</option>
                <option value="pickup">Самовывоз из пункта выдачи</option>
              </select>
            </div>

            {values.deliveryType === 'courier' && (
              <div className={styles.field}>
                <label htmlFor="address" className={styles.label}>
                  Адрес доставки *
                </label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  className={`${styles.input} ${showError('address') ? styles.inputInvalid : ''}`}
                  value={values.address}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={showError('address')}
                  aria-describedby={showError('address') ? 'error-address' : undefined}
                />
                {showError('address') && (
                  <p id="error-address" className={styles.errorText} role="alert">
                    {errors.address}
                  </p>
                )}
              </div>
            )}

            <div className={styles.field}>
              <label htmlFor="comment" className={styles.label}>
                Комментарий к заказу
              </label>
              <textarea
                id="comment"
                name="comment"
                rows="3"
                className={`${styles.input} ${showError('comment') ? styles.inputInvalid : ''}`}
                value={values.comment}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={showError('comment')}
                aria-describedby={
                  showError('comment') ? 'error-comment comment-counter' : 'comment-counter'
                }
              />
              <div className={styles.metaRow}>
                {showError('comment') && (
                  <p id="error-comment" className={styles.errorText} role="alert">
                    {errors.comment}
                  </p>
                )}
                <span
                  id="comment-counter"
                  className={`${styles.counter} ${isCommentOver ? styles.counterOver : ''}`}
                >
                  {values.comment.length} / {MAX_COMMENT_LENGTH}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={isCommentOver}
            >
              Подтвердить заказ ({formatPrice(totals.total)})
            </button>
          </form>

          <aside className={styles.summary}>
            <h2>Ваш заказ</h2>
            <p>Позиций: {totals.totalCount} шт.</p>
            <p>Скидка: −{formatPrice(totals.discountAmount)}</p>
            <p>НДС (20%): {formatPrice(totals.vatAmount)}</p>
            <p>
              <strong>Итого: {formatPrice(totals.total)}</strong>
            </p>
          </aside>
        </div>
      )}
    </section>
  );
}
