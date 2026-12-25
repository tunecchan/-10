import styles from './StatusView.module.css';

export function Loader({ text = 'Загрузка данных...' }) {
  return (
    <div className={styles.box} role="status" aria-live="polite">
      <p>{text}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className={`${styles.box} ${styles.error}`} role="alert">
      <p>{message}</p>
      {onRetry && (
        <button type="button" className={styles.retryBtn} onClick={onRetry}>
          Повторить запрос
        </button>
      )}
    </div>
  );
}

export function EmptyState({ text = 'По вашему запросу ничего не найдено' }) {
  return (
    <div className={styles.box}>
      <p>{text}</p>
    </div>
  );
}
