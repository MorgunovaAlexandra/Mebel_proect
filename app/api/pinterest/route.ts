// app/api/pinterest/route.ts

import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { productTitle, productImage, productUrl, productPrice } = body;

    const accessToken = process.env.PINTEREST_ACCESS_TOKEN;
    const boardId = process.env.PINTEREST_BOARD_ID;

    // Если Pinterest не настроен — просто возвращаем успех (без ошибки)
    if (!accessToken || !boardId) {
      console.log('ℹ️ Pinterest не настроен, пропускаем');
      return NextResponse.json(
        { success: true, message: 'Pinterest не настроен' },
        { status: 200 }
      );
    }

    const description = `
📐 ${productTitle}
💰 Цена: $${productPrice}
🔧 Скачать чертёж: ${productUrl}

#чертежимебели #мебельсвоимируками #DIY #мебель #чертеж
    `.trim();

    const response = await fetch('https://api.pinterest.com/v5/pins', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: productTitle,
        description: description,
        link: productUrl,
        board_id: boardId,
        media_source: {
          source_type: 'image_url',
          url: productImage,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('❌ Ошибка Pinterest:', data);
      return NextResponse.json(
        { success: false, error: data.message || 'Ошибка Pinterest' },
        { status: response.status }
      );
    }

    console.log('✅ Пин создан в Pinterest:', data.id);
    return NextResponse.json({ success: true, pinId: data.id, url: data.link });
  } catch (error) {
    console.error('❌ Ошибка Pinterest:', error);
    // Возвращаем успех, чтобы не ломать сайт
    return NextResponse.json(
      { success: true, message: 'Pinterest временно недоступен' },
      { status: 200 }
    );
  }
}