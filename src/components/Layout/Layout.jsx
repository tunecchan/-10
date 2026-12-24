import { useMemo } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import styles from './Layout.module.css';

export function Layout() {
  const { items } = useCart();

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const getLinkClass = ({ isActive }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link;

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <NavLink to="/" className={styles.logo}>
            TechStore
          </NavLink>
          <nav className={styles.nav} aria-label="Основная навигация">
            <NavLink to="/" end className={getLinkClass}>
              Каталог
            </NavLink>
            <NavLink to="/cart" className={getLinkClass}>
              Корзина {totalItems > 0 ? `(${totalItems})` : ''}
            </NavLink>
            <NavLink to="/checkout" className={getLinkClass}>
              Оформление
            </NavLink>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <p>TechStore — Интернет-магазин (Лабораторная работа №10)</p>
      </footer>
    </div>
  );
}
