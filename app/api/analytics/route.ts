// app/api/analytics/route.ts

import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log('📊 Получены данные аналитики:', body);

    // Просто сохраняем в лог (для теста)
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('❌ Ошибка аналитики:', error);
    return NextResponse.json({ success: false, error: 'Ошибка' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    sales: [],
    subscriptions: [],
    errors: [],
    abTests: [],
    traffic: { visitors: 0, pageViews: 0, topPages: [] }
  });
}