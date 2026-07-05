'use client';

import { useState } from 'react';

interface PinterestPublishData {
  productTitle: string;
  productImage: string;
  productUrl: string;
  productPrice: number;
}

export function usePinterest() {
  const [isPublishing, setIsPublishing] = useState(false);

  const publishToPinterest = async (data: PinterestPublishData): Promise<boolean> => {
    setIsPublishing(true);
    try {
      const response = await fetch('/api/pinterest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (result.success) {
        console.log('✅ Опубликовано в Pinterest:', result.url);
        return true;
      } else {
        console.error('❌ Ошибка публикации:', result.error);
        return false;
      }
    } catch (error) {
      console.error('❌ Ошибка:', error);
      return false;
    } finally {
      setIsPublishing(false);
    }
  };

  return { publishToPinterest, isPublishing };
}