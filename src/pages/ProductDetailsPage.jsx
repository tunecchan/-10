import { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { fetchProductById } from '../api/client';
import { formatPrice } from '../utils/formatters';
import { Loader, ErrorState } from '../components/StatusView/StatusView';
import styles from './ProductDetailsPage.module.css';

export function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [product, setProduct] = useState(location.state?.product || null);
  const [status, setStatus] = useState(location.state?.product ? 'success' : 'loading');
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    if (!product) {
      setStatus('loading');
    }
    setError('');

    fetchProductById(id, { signal: controller.signal })
      .then((data) => {
        setProduct(data);
        setStatus('success');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Ошибка загрузки товара');
        setStatus('error');
      });

    return () => controller.abort();
  }, [id]);

  const handleBack = () => {
    if (location.state?.from) {
      navigate(location.state.from);
    } else {
      navigate('/');
    }
  };

  const handleImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = '/placeholder.svg';
  };

  return (
    <section>
      <button type="button" className={styles.backBtn} onClick={handleBack}>
        ← Назад в каталог
      </button>

      {status === 'loading' && !product && <Loader text="Загрузка карточки товара..." />}

      {status === 'error' && !product && (
        <ErrorState message={error} onRetry={() => navigate(0)} />
      )}

      {product && (
        <article className={styles.card}>
          <div className={styles.imageBox}>
            <img
              src={product.image}
              alt={product.title}
              className={styles.image}
              onError={handleImgError}
            />
          </div>

          <div className={styles.info}>
            <span className={styles.category}>{product.category}</span>
            <h1 className={styles.title}>{product.title}</h1>
            <p className={styles.price}>{formatPrice(product.price)}</p>
            <p>
              <strong>Рейтинг:</strong> ★ {product.rating} |{' '}
              <strong>Статус:</strong> {product.inStock ? 'В наличии' : 'Нет в наличии'}
            </p>
            <p className={styles.desc}>{product.description}</p>
          </div>
        </article>
      )}
    </section>
  );
}
