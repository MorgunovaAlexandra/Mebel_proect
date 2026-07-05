'use client';

import { useState, useEffect } from 'react';

export default function Header() {
  const [isDark, setIsDark] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
      setIsDark(true);
    }

    const updateCart = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      setCartCount(cart.reduce((sum: number, item: any) => sum + item.quantity, 0));
    };

    updateCart();
    window.addEventListener('storage', updateCart);
    window.addEventListener('cartUpdated', updateCart);

    return () => {
      window.removeEventListener('storage', updateCart);
      window.removeEventListener('cartUpdated', updateCart);
    };
  }, []);

  const toggleTheme = () => {
    document.body.classList.toggle('dark-mode');
    const isNowDark = document.body.classList.contains('dark-mode');
    setIsDark(isNowDark);
    localStorage.setItem('theme', isNowDark ? 'dark' : 'light');
  };

  const openCart = () => {
    document.getElementById('cartModal')?.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  return (
    <header>
      <div className="logo">🏠 <span>Мебель</span>Проект</div>
      <div className="nav">
        <a href="#catalog">Чертежи</a>
        <a href="#subscribe">Подписка</a>
        <a href="#eggner">Сочетания</a>
        <a href="#">Контакты</a>
        <a href="#faq">❓ FAQ</a>
        <button className="theme-toggle" onClick={toggleTheme} title="Переключить тему">
          {isDark ? '☀️' : '🌙'}
        </button>
        <button className="cart-btn" onClick={openCart} title="Корзина">
          🛒
          <span className={`cart-badge ${cartCount > 0 ? 'show' : ''}`}>{cartCount}</span>
        </button>
      </div>
    </header>
  );
}