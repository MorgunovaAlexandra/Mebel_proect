// app/lib/email.ts

'use server';

import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendSubscriptionEmail(email: string) {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: '✅ Вы подписались на МебельПроект!',
    html: `
      <h2>Спасибо за подписку! 🎉</h2>
      <p>Вы получите бесплатный чертёж тумбы и скидку на первый заказ.</p>
      <p>А пока — посмотрите наши чертежи на сайте:</p>
      <p><a href="https://mebelproecte.onrender.com">Перейти в каталог</a></p>
      <br>
      <p>С уважением,<br>Команда МебельПроект</p>
    `,
  });
}

export async function sendPurchaseEmail(
  email: string,
  productTitle: string,
  productPrice: number,
  attachments: any[] = []
) {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: `📐 Ваш чертёж: ${productTitle}`,
    html: `
      <h2>Спасибо за покупку! 🎉</h2>
      <p>Вы приобрели чертёж: <strong>${productTitle}</strong></p>
      <p>Стоимость: <strong>$${productPrice}</strong></p>
      <br>
      ${attachments.length > 0
      ? '<p>📎 Файл чертежа прикреплён к письму.</p>'
      : '<p>⚠️ Файл чертежа временно недоступен. Мы отправим его вам в ближайшее время.</p>'
    }
      <br>
      <p>С уважением,<br>Команда МебельПроект</p>
    `,
    attachments,
  });
}