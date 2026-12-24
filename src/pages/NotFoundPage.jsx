import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section style={{ textAlign: 'center', padding: '40px 0' }}>
      <h1>404 — Страница не найдена</h1>
      <p>Похоже, такой страницы не существует.</p>
      <Link to="/" style={{ color: 'var(--accent)', fontWeight: 600 }}>
        Вернуться в каталог
      </Link>
    </section>
  );
}
