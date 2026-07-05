// app/api/subscribe/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { sendSubscriptionEmail } from '@/lib/email';
import { sendTelegramMessage } from '@/lib/telegram';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { success: false, error: 'Неверный email' },
        { status: 400 }
      );
    }

    // Отправляем письмо
    await sendSubscriptionEmail(email);

    // Отправляем уведомление в Telegram
    await sendTelegramMessage(
      `📬 НОВЫЙ ПОДПИСЧИК!\n\n📧 Email: ${email}\n🕐 ${new Date().toLocaleString('ru-RU')}`
    );

    return NextResponse.json(
      { success: true, message: 'Подписка оформлена!' },
      { status: 200 }
    );
  } catch (error) {
    console.error('❌ Ошибка подписки:', error);
    return NextResponse.json(
      { success: false, error: 'Ошибка сервера' },
      { status: 500 }
    );
  }
}