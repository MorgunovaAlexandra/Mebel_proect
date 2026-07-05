import { NextRequest, NextResponse } from 'next/server';
import { handleCallbackQuery } from '@/lib/telegram';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (body.callback_query) {
      await handleCallbackQuery(body.callback_query);
      return NextResponse.json({ ok: true });
    }

    if (body.message && body.message.text) {
      const text = body.message.text;
      const chatId = body.message.chat.id;

      if (text === '/start') {
        await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: `
🏠 <b>Добро пожаловать в МебельПроект!</b>

📐 Здесь вы найдёте готовые чертежи мебели с 3D-визуализацией.

🔧 Перейдите на сайт, чтобы скачать чертежи:
👉 https://mebelproecte.onrender.com

📬 Подпишитесь, чтобы получать новинки первыми!
            `.trim(),
            parse_mode: 'HTML',
          }),
        });
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('❌ Ошибка webhook:', error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}