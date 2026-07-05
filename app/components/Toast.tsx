'use client';

import { useEffect } from 'react';

export default function Toast() {
  useEffect(() => {
    // Глобальная функция для показа тостов
    (window as any).showToast = (text: string) => {
      const toast = document.getElementById('toast');
      if (toast) {
        toast.textContent = text;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 4000);
      }
    };
  }, []);

  return <div className="toast" id="toast"></div>;
}