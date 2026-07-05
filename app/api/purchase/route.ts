import { NextRequest, NextResponse } from 'next/server';
import { sendPurchaseEmail } from '@/lib/email';
import { sendTelegramMessage } from '@/lib/telegram';
import fs from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, productId, productTitle, productPrice } = body;

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { success: false, error: 'Неверный email' },
        { status: 400 }
      );
    }

    const pdfPath = path.join(process.cwd(), 'public', 'pdf', `chertezh_${productId}.pdf`);
    let attachments = [];
    if (fs.existsSync(pdfPath)) {
      attachments = [{ filename: `${productTitle}.pdf`, path: pdfPath }];
    }

    await sendPurchaseEmail(email, productTitle, productPrice, attachments);
    await sendPurchaseEmail(process.env.EMAIL_USER!, productTitle, productPrice, attachments);

    await sendTelegramMessage(`
🪵 <b>НОВАЯ ПОКУПКА!</b>

📐 Товар: <b>${productTitle}</b>
💰 Цена: <b>$${productPrice}</b>
📧 Email: <code>${email}</code>
🕐 ${new Date().toLocaleString('ru-RU')}
    `.trim());

    return NextResponse.json({ success: true, message: 'Чертёж отправлен на почту!' });
  } catch (error) {
    console.error('❌ Ошибка покупки:', error);
    return NextResponse.json({ success: false, error: 'Ошибка сервера' }, { status: 500 });
  }
}