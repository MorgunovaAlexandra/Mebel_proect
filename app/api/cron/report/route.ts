import { NextRequest, NextResponse } from 'next/server';
import { sendDailyReport } from '@/lib/report';
import { sendTelegramMessage } from '@/lib/telegram';

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    const expectedKey = process.env.CRON_SECRET_KEY;

    if (!expectedKey || authHeader !== `Bearer ${expectedKey}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const date = new Date().toISOString().split('T')[0];
    const analyticsUrl = `http://localhost:3000/api/analytics?date=${date}`;
    const response = await fetch(analyticsUrl);
    const reportData = await response.json();

    await sendDailyReport(reportData);

    await sendTelegramMessage(`
📊 <b>ЕЖЕДНЕВНЫЙ ОТЧЁТ</b>

📅 ${date}
💰 Выручка: <b>$${reportData.sales.total}</b>
📦 Продано: <b>${reportData.sales.items.reduce((sum: number, i: any) => sum + i.quantity, 0)} шт.</b>
👥 Подписчиков: <b>${reportData.subscriptions}</b>
👀 Посетителей: <b>${reportData.traffic.visitors}</b>
⚠️ Ошибок: <b>${reportData.errors.length}</b>

🔗 Полный отчёт на почте!
    `.trim());

    console.log('✅ Ежедневный отчёт отправлен');
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('❌ Ошибка отправки отчёта:', error);
    return NextResponse.json({ success: false, error: 'Server error' }, { status: 500 });
  }
}