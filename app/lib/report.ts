'use client';

import nodemailer from 'nodemailer';

interface DailyReportData {
  date: string;
  sales: { total: number; items: Array<{ productId: number; title: string; quantity: number; revenue: number }> };
  subscriptions: number;
  errors: Array<{ message: string; count: number; url?: string }>;
  abTests: Array<{ testId: string; variant: string; views: number; conversions: number; conversionRate: number }>;
  traffic: { visitors: number; pageViews: number; topPages: Array<{ url: string; views: number }> };
}

export async function sendDailyReport(reportData: DailyReportData) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const formatCurrency = (amount: number) => `$${amount.toFixed(2)}`;
  const formatPercent = (value: number) => `${(value * 100).toFixed(1)}%`;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 20px; background: #f8f6f2; }
        .header { background: #a67c5b; color: white; padding: 20px; border-radius: 12px 12px 0 0; text-align: center; }
        .header h1 { margin: 0; font-size: 24px; }
        .section { background: white; padding: 20px; margin: 16px 0; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); }
        .section h2 { color: #a67c5b; margin-top: 0; font-size: 18px; border-bottom: 2px solid #f0ebe4; padding-bottom: 8px; }
        .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin: 12px 0; }
        .stat-card { background: #f8f6f2; padding: 16px; border-radius: 8px; text-align: center; }
        .stat-card .number { font-size: 28px; font-weight: 700; color: #a67c5b; }
        .stat-card .label { font-size: 12px; color: #888; margin-top: 4px; }
        table { width: 100%; border-collapse: collapse; margin: 12px 0; }
        th { background: #f0ebe4; padding: 8px 12px; text-align: left; font-weight: 600; font-size: 13px; }
        td { padding: 8px 12px; border-bottom: 1px solid #f0ebe4; font-size: 14px; }
        .badge-danger { background: #ffebee; color: #c62828; padding: 2px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; }
        .progress-bar { background: #f0ebe4; border-radius: 20px; height: 6px; overflow: hidden; margin-top: 4px; }
        .progress-bar .fill { height: 100%; background: #a67c5b; border-radius: 20px; }
        .footer { text-align: center; padding: 20px; color: #888; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>📊 МебельПроект — Ежедневный отчёт</h1>
        <p>${reportData.date}</p>
      </div>

      <div class="section">
        <h2>💰 Продажи</h2>
        <div class="stats-grid">
          <div class="stat-card"><div class="number">${reportData.sales.total.toFixed(2)}</div><div class="label">Выручка</div></div>
          <div class="stat-card"><div class="number">${reportData.sales.items.reduce((sum, i) => sum + i.quantity, 0)}</div><div class="label">Продано</div></div>
          <div class="stat-card"><div class="number">${reportData.subscriptions}</div><div class="label">Подписчиков</div></div>
          <div class="stat-card"><div class="number">${reportData.traffic.visitors}</div><div class="label">Посетителей</div></div>
        </div>

        <table>
          <thead><tr><th>Товар</th><th>Кол-во</th><th>Выручка</th></tr></thead>
          <tbody>
            ${reportData.sales.items.map(item => `
              <tr><td>${item.title}</td><td>${item.quantity}</td><td>${formatCurrency(item.revenue)}</td></tr>
            `).join('')}
            ${reportData.sales.items.length === 0 ? '<tr><td colspan="3" style={{text-align:center;color:#888;padding:20px}}>Нет продаж</td></tr>' : ''}
          </tbody>
        </table>
      </div>

      <div class="section">
        <h2>🧪 A/B-тесты</h2>
        ${reportData.abTests.length > 0 ? `
          <table>
            <thead><tr><th>Тест</th><th>Вариант</th><th>Показов</th><th>Конверсий</th><th>CR</th></tr></thead>
            <tbody>
              ${reportData.abTests.map(test => `
                <tr>
                  <td>${test.testId}</td>
                  <td><strong>${test.variant}</strong></td>
                  <td>${test.views}</td>
                  <td>${test.conversions}</td>
                  <td>
                    ${formatPercent(test.conversionRate)}
                    <div class="progress-bar"><div class="fill" style={{width:${test.conversionRate * 100}%}}></div></div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        ` : '<p style={{color:#888,text-align:center,padding:12px}}>Нет данных</p>'}
      </div>

      <div class="section">
        <h2>⚠️ Ошибки</h2>
        ${reportData.errors.length > 0 ? `
          <table>
            <thead><tr><th>Ошибка</th><th>Кол-во</th></tr></thead>
            <tbody>
              ${reportData.errors.map(error => `
                <tr><td>${error.message}</td><td><span class="badge-danger">${error.count}</span></td></tr>
              `).join('')}
            </tbody>
          </table>
        ` : '<p style={{color:#888,text-align:center;padding:12px}}>✅ Ошибок нет</p>'}
      </div>

      <div class="footer">Отчёт сгенерирован автоматически • МебельПроект • ${new Date().toLocaleString()}</div>
    </body>
    </html>
  `;

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.REPORT_EMAIL || process.env.EMAIL_USER,
    subject: `📊 Ежедневный отчёт — ${reportData.date}`,
    html,
  });
}