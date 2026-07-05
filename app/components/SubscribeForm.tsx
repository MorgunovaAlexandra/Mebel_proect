'use client';

import { useState } from 'react';
import { useAnalytics } from '@/hooks/useAnalytics';

export default function SubscribeForm() {
  const { track } = useAnalytics();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('⚠️ Введите корректный email');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      if (data.success) {
        showToast('🎉 Спасибо! Чертёж-подарок отправлен на почту');
        track({ type: 'subscribe', email });
        setEmail('');
      } else {
        showToast(`❌ ${data.error || 'Ошибка'}`);
      }
    } catch {
      showToast('❌ Ошибка сервера');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (text: string) => {
    const toast = document.getElementById('toast');
    if (toast) {
      toast.textContent = text;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 4000);
    }
  };

  return (
    <section className="subscribe" id="subscribe">
      <div>
        <h3>📬 Бесплатный чертёж?</h3>
        <p>Подпишитесь, и мы пришлём вам схему простой тумбы в подарок + скидку на первый заказ.</p>
      </div>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Ваш email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" className="btn" disabled={loading}>
          {loading ? '⏳ Отправка...' : 'Получить'}
        </button>
      </form>
    </section>
  );
}