'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useAnalytics } from '@/hooks/useAnalytics';

interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

export default function Cart() {
  const { track } = useAnalytics();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const loadCart = () => {
      const saved = localStorage.getItem('cart');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Загружаем полные данные товаров
        const products = [
          { id: 1, title: 'Комод 4 ящика', price: 28, image: '/images/komod.jpg' },
          { id: 2, title: 'Стол-книжка трансформер', price: 35, image: '/images/stol.png' },
          { id: 3, title: 'Тумба под телевизор', price: 32, image: '/images/tumba.jpg' },
        ];
        const fullCart = parsed.map((item: any) => {
          const product = products.find(p => p.id === item.id);
          return { ...item, ...product };
        });
        setCart(fullCart);
      }
    };

    loadCart();
    window.addEventListener('cartUpdated', loadCart);
    return () => window.removeEventListener('cartUpdated', loadCart);
  }, []);

  const updateQuantity = (id: number, change: number) => {
    const updated = cart
      .map(item => {
        if (item.id === id) {
          const newQty = item.quantity + change;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      })
      .filter(Boolean) as CartItem[];
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const removeItem = (id: number) => {
    const updated = cart.filter(item => item.id !== id);
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const getTotal = () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const openModal = () => {
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsOpen(false);
    document.body.style.overflow = '';
  };

  const checkout = () => {
    if (cart.length === 0) return;
    track({ type: 'checkout', total: getTotal(), itemsCount: cart.length });
    closeModal();
    document.getElementById('orderModal')?.classList.add('open');
  };

  return (
    <>
      <div className={`cart-modal ${isOpen ? 'open' : ''}`} id="cartModal">
        <div className="cart-modal-content">
          <h2>
            🛒 Корзина
            <button className="close-cart" onClick={closeModal}>✕</button>
          </h2>

          {cart.length === 0 ? (
            <div className="cart-empty">
              <span>🛒</span>
              Корзина пуста<br />
              <small style={{ fontSize: '14px', color: '#aaa' }}>Добавьте чертежи, чтобы оформить заказ</small>
            </div>
          ) : (
            <>
              <ul className="cart-items">
                {cart.map(item => (
                  <li key={item.id} className="cart-item">
                    <Image src={item.image} alt={item.title} width={70} height={70} />
                    <div className="cart-item-info">
                      <div className="item-title">{item.title}</div>
                      <div className="item-price">${item.price}</div>
                    </div>
                    <div className="cart-item-controls">
                      <button className="remove-item" onClick={() => removeItem(item.id)}>✕</button>
                      <button className="qty-btn" onClick={() => updateQuantity(item.id, -1)}>−</button>
                      <span className="item-qty">{item.quantity}</span>
                      <button className="qty-btn" onClick={() => updateQuantity(item.id, 1)}>+</button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="cart-total">
                <span>Итого:</span>
                <span className="total-price">${getTotal().toFixed(2)}</span>
                <button className="btn-checkout" onClick={checkout}>Оформить заказ →</button>
              </div>
            </>
          )}
        </div>
      </div>

      <style jsx>{`
        .cart-modal {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(6px);
          align-items: center;
          justify-content: center;
          z-index: 999;
        }

        .cart-modal.open {
          display: flex;
        }

        .cart-modal-content {
          background: var(--modal-bg, white);
          max-width: 700px;
          width: 95%;
          max-height: 85vh;
          border-radius: 32px;
          padding: 40px;
          animation: pop 0.3s ease-out;
          overflow-y: auto;
          box-shadow: 0 40px 60px rgba(0,0,0,0.3);
          transition: background 0.3s ease;
        }

        .cart-modal-content h2 {
          font-size: 28px;
          margin-bottom: 8px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: var(--text-primary, #1e1e1e);
        }

        .cart-modal-content .close-cart {
          background: none;
          border: none;
          font-size: 32px;
          cursor: pointer;
          color: #888;
          transition: color 0.2s;
          line-height: 1;
        }

        .cart-empty {
          text-align: center;
          padding: 40px 0;
          color: #888;
          font-size: 18px;
        }

        .cart-empty span {
          font-size: 48px;
          display: block;
          margin-bottom: 12px;
        }

        .cart-items {
          list-style: none;
          margin: 16px 0 20px 0;
        }

        .cart-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px 0;
          border-bottom: 1px solid #eee;
        }

        .cart-item img {
          width: 70px;
          height: 70px;
          border-radius: 12px;
          object-fit: cover;
          background: #f0ebe4;
          flex-shrink: 0;
        }

        .cart-item-info {
          flex: 1;
        }

        .cart-item-info .item-title {
          font-weight: 600;
          font-size: 16px;
        }

        .cart-item-info .item-price {
          color: #a67c5b;
          font-weight: 600;
          font-size: 15px;
        }

        .cart-item-controls {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .cart-item-controls button {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1px solid #ddd;
          background: white;
          cursor: pointer;
          font-size: 18px;
          font-weight: 600;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cart-item-controls button:hover {
          background: #f0ebe4;
          border-color: #a67c5b;
        }

        .cart-item-controls .item-qty {
          font-weight: 600;
          min-width: 24px;
          text-align: center;
        }

        .cart-item-controls .remove-item {
          background: none;
          border: none;
          color: #ccc;
          font-size: 18px;
          cursor: pointer;
          transition: color 0.2s;
          padding: 0 4px;
        }

        .cart-item-controls .remove-item:hover {
          color: #e53935;
        }

        .cart-total {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 16px;
          border-top: 2px solid #e0d6c8;
          font-size: 20px;
          font-weight: 700;
          flex-wrap: wrap;
          gap: 12px;
        }

        .cart-total .total-price {
          color: #a67c5b;
          font-size: 26px;
        }

        .btn-checkout {
          background: #a67c5b;
          color: white;
          border: none;
          padding: 14px 36px;
          border-radius: 40px;
          font-weight: 600;
          font-size: 16px;
          cursor: pointer;
          transition: background 0.3s, transform 0.1s;
        }

        .btn-checkout:hover {
          background: #8b6b4a;
          transform: scale(1.02);
        }

        @keyframes pop {
          0% { transform: scale(0.9); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }

        @media (max-width: 600px) {
          .cart-modal-content {
            padding: 24px 16px;
          }
          .cart-item {
            flex-wrap: wrap;
          }
          .cart-item img {
            width: 50px;
            height: 50px;
          }
          .cart-total {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </>
  );
}