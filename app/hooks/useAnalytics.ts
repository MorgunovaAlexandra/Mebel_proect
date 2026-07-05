'use client';

import { sendEvent, sendYandexGoal } from '@/lib/analytics';
//import { captureEvent } from '@/lib/sentry';

type AnalyticsEvent =
  | { type: 'view_3d'; productId: number; productTitle: string }
  | { type: 'download_pdf'; productId: number; productTitle: string }
  | { type: 'add_to_cart'; productId: number; productTitle: string; price: number }
  | { type: 'remove_from_cart'; productId: number; productTitle: string }
  | { type: 'checkout'; total: number; itemsCount: number }
  | { type: 'purchase'; productId: number; productTitle: string; price: number; quantity: number }
  | { type: 'subscribe'; email: string }
  | { type: 'view_product'; productId: number; productTitle: string };

export function useAnalytics() {
  const track = async (event: AnalyticsEvent) => {
    switch (event.type) {
      case 'view_3d':
        sendEvent('view_3d', '3D', event.productTitle, event.productId);
        sendYandexGoal('view_3d', { product_id: event.productId });
        break;

      case 'download_pdf':
        sendEvent('download_pdf', 'PDF', event.productTitle, event.productId);
        sendYandexGoal('download_pdf', { product_id: event.productId });
        break;

      case 'add_to_cart':
        sendEvent('add_to_cart', 'Cart', event.productTitle, event.price);
        sendYandexGoal('add_to_cart', {
          product_id: event.productId,
          price: event.price,
        });
        break;

      case 'remove_from_cart':
        sendEvent('remove_from_cart', 'Cart', event.productTitle);
        break;

      case 'checkout':
        sendEvent('checkout', 'Checkout', `Total: $${event.total}`, event.itemsCount);
        sendYandexGoal('checkout', { total: event.total });
        break;

      case 'purchase':
        sendEvent('purchase', 'Purchase', event.productTitle, event.price);
        sendYandexGoal('purchase', {
          product_id: event.productId,
          price: event.price,
          quantity: event.quantity,
        });
        break;

      case 'subscribe':
        sendEvent('subscribe', 'Lead', event.email);
        sendYandexGoal('subscribe', { email: event.email });
        break;

      case 'view_product':
        sendEvent('view_product', 'Product', event.productTitle, event.productId);
        break;

      default:
        console.warn('Unknown event type:', event);
    }

    //captureEvent(event.type, event);

    try {
      await fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: event.type === 'purchase' ? 'sale' :
            event.type === 'subscribe' ? 'subscription' :
              event.type === 'view_3d' || event.type === 'view_product' ? 'page_view' :
                'unknown',
          data: event,
        }),
      });
    } catch (error) {
      console.error('❌ Ошибка отправки в аналитику:', error);
    }
  };

  return { track };
}