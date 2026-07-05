'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useAnalytics } from '@/hooks/useAnalytics';
import { getPrice, getTestInfo, trackTestConversion } from '@/lib/ab-testing';
import { usePinterest } from '@/hooks/usePinterest';
// import { publishToChannel } from '@/lib/telegram'; // Временно отключаем, если нет канала

interface Product {
  id: number;
  title: string;
  desc: string;
  price: number;
  model: string;
  image: string;
  pdf: string;
}

const productsData: Product[] = [
  {
    id: 1,
    title: 'Комод 4 ящика',
    desc: 'Классическая модель с направляющими полного выдвижения. Подробная схема сборки и раскроя.',
    price: 28,
    model: '/models/komod.glb',
    image: '/images/komod.jpg',
    pdf: '/pdf/komod_chertezh.pdf',
  },
  {
    id: 2,
    title: 'Стол-книжка трансформер',
    desc: 'Раскладной стол для кухни или балкона. Экономит место, чертёж с размерами и узлами.',
    price: 35,
    model: '/models/stol.glb',
    image: '/images/stol.png',
    pdf: '/pdf/stol_chertezh.pdf',
  },
  {
    id: 3,
    title: 'Тумба под телевизор',
    desc: 'Стильная тумба с открытыми полками и ящиками. Схема сборки в изометрии.',
    price: 32,
    model: '/models/tumba.glb',
    image: '/images/tumba.jpg',
    pdf: '/pdf/tumba_chertezh.pdf',
  },
];

export default function ProductGrid() {
  const { track } = useAnalytics();
  const { publishToPinterest, isPublishing } = usePinterest();
  const trackedProducts = useRef<Set<number>>(new Set());
  const [cart, setCart] = useState<{ id: number; quantity: number }[]>([]);
  const [isClient, setIsClient] = useState(false);

  // Помечаем, что мы на клиенте
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Применяем A/B-тесты к товарам (только на клиенте)
  const products = productsData.map((product) => {
    let testId: 'komodPrice' | 'stolPrice' | 'tumbaPrice' | undefined;
    if (product.id === 1) testId = 'komodPrice';
    else if (product.id === 2) testId = 'stolPrice';
    else if (product.id === 3) testId = 'tumbaPrice';

    if (testId && isClient) {
      const testPrice = getPrice(testId, product.price);
      const testInfo = getTestInfo(testId);
      return { ...product, price: testPrice, _testInfo: testInfo };
    }
    return { ...product, _testInfo: null };
  });

  // Публикация в Telegram канал (временно отключена)
  // useEffect(() => {
  //   if (!isClient) return;
  //   const publishedToChannel = JSON.parse(localStorage.getItem('publishedToChannel') || '[]');
  //   products.forEach(async (product) => {
  //     if (!publishedToChannel.includes(product.id)) {
  //       const success = await publishToChannel({
  //         title: product.title,
  //         description: product.desc.slice(0, 100) + '...',
  //         price: product.price,
  //         imageUrl: product.image.startsWith('http')
  //           ? product.image
  //           : `https://mebelproecte.onrender.com${product.image}`,
  //         productUrl: 'https://mebelproecte.onrender.com/#catalog',
  //         productId: product.id,
  //       });
  //       if (success) {
  //         const updated = [...publishedToChannel, product.id];
  //         localStorage.setItem('publishedToChannel', JSON.stringify(updated));
  //       }
  //     }
  //   });
  // }, [products, isClient]);

  // Отслеживание просмотров
  useEffect(() => {
    if (!isClient) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = parseInt(entry.target.getAttribute('data-id') || '0');
            const title = entry.target.getAttribute('data-title') || '';
            if (id && !trackedProducts.current.has(id)) {
              trackedProducts.current.add(id);
              track({ type: 'view_product', productId: id, productTitle: title });

              const product = products.find((p) => p.id === id);
              if (product && (product as any)._testInfo) {
                const testId = id === 1 ? 'komodPrice' : id === 2 ? 'stolPrice' : 'tumbaPrice';
                trackTestConversion(testId as any, 'view');
              }
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll('.product-card').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [products, track, isClient]);

  // Загружаем корзину
  useEffect(() => {
    if (!isClient) return;
    const saved = localStorage.getItem('cart');
    if (saved) setCart(JSON.parse(saved));
  }, [isClient]);

  const addToCart = (product: Product) => {
    if (!isClient) return;

    const existing = cart.find((item) => item.id === product.id);
    const updated = existing
      ? cart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      )
      : [...cart, { id: product.id, quantity: 1 }];
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));

    track({
      type: 'add_to_cart',
      productId: product.id,
      productTitle: product.title,
      price: product.price,
    });

    const testId = product.id === 1 ? 'komodPrice' : product.id === 2 ? 'stolPrice' : 'tumbaPrice';
    trackTestConversion(testId as any, 'cart');

    window.dispatchEvent(new Event('cartUpdated'));

    // Публикация в Pinterest
    const published = JSON.parse(localStorage.getItem('publishedProducts') || '[]');
    if (!published.includes(product.id)) {
      publishToPinterest({
        productTitle: product.title,
        productImage: product.image,
        productUrl: window.location.href + '#catalog',
        productPrice: product.price,
      }).then((success) => {
        if (success) {
          const updatedList = [...published, product.id];
          localStorage.setItem('publishedProducts', JSON.stringify(updatedList));
        }
      });
    }
  };

  return (
    <section className="catalog" id="catalog">
      <h2>📐 Наши чертежи с 3D-просмотром</h2>

      {process.env.NODE_ENV === 'development' && (
        <div
          style={{
            background: '#f0ebe4',
            padding: '12px 20px',
            borderRadius: '12px',
            marginBottom: '20px',
            fontSize: '14px',
            color: '#555',
          }}
        >
          🧪 <strong>A/B-тестирование активно:</strong>{' '}
          {products
            .map((p) => {
              const info = (p as any)._testInfo;
              return info ? `${p.title}: ${info.label} ($${p.price})` : null;
            })
            .filter(Boolean)
            .join(' | ')}
        </div>
      )}

      <div className="grid">
        {products.map((product) => {
          const testInfo = (product as any)._testInfo;
          return (
            <div
              key={product.id}
              className="card product-card"
              data-id={product.id}
              data-title={product.title}
            >
              {testInfo && (
                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: '#a67c5b',
                    color: 'white',
                    fontSize: '10px',
                    padding: '2px 10px',
                    borderRadius: '20px',
                    fontWeight: '600',
                    zIndex: 10,
                  }}
                >
                  {testInfo.label}
                </div>
              )}

              <div className="viewer-container">
                <Image
                  src={product.image}
                  alt={product.title}
                  width={400}
                  height={240}
                  className="model-image"
                  priority={product.id === 1}
                  loading={product.id === 1 ? 'eager' : 'lazy'}
                />
              </div>

              <h3 className="card-title">{product.title}</h3>
              <p className="card-desc">{product.desc}</p>

              <div style={{ marginTop: 'auto' }}>
                <a href={product.pdf} download className="btn-pdf" style={{ marginBottom: '8px' }}>
                  📐 Сборочный чертёж (PDF)
                </a>

                <div className="card-footer">
                  <span className="price">${product.price}</span>
                  <button className="btn-add-cart" onClick={() => addToCart(product)}>
                    🛒 В корзину
                  </button>
                  <button className="btn-small">Купить</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}