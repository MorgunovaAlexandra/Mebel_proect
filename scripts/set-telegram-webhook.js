const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

if (!BOT_TOKEN) {
  console.error('❌ TELEGRAM_BOT_TOKEN не найден');
  process.exit(1);
}

const webhookUrl = 'https://mebelproecte.onrender.com/api/telegram/webhook';

async function setWebhook() {
  try {
    const response = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/setWebhook?url=${webhookUrl}`
    );
    const data = await response.json();

    if (data.ok) {
      console.log('✅ Webhook установлен:', webhookUrl);
    } else {
      console.error('❌ Ошибка установки webhook:', data);
    }
  } catch (error) {
    console.error('❌ Ошибка:', error);
  }
}

setWebhook();