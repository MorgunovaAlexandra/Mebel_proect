// app/components/FAQ.tsx

'use client';

import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: 'Какие форматы чертежей я получу?',
    answer: 'Вы получите PDF-файл с полной схемой сборки, деталировкой, спецификацией материалов и инструкцией. Все чертежи имеют 3D-визуализацию для наглядности.',
  },
  {
    question: 'Смогу ли я собрать мебель самостоятельно?',
    answer: 'Да! Чертежи разработаны специально для самостоятельной сборки. Каждый шаг подробно описан, есть схема с размерами и перечень необходимых материалов. Средний уровень сложности — 3 из 5.',
  },
  {
    question: 'Какие материалы нужны для сборки?',
    answer: 'В спецификации указаны все необходимые материалы: ЛДСП, кромка, направляющие, ручки, конфирматы, шканты и другие крепления. Вы можете использовать любые материалы по вашему выбору.',
  },
  {
    question: 'Можно ли изменить размеры чертежа?',
    answer: 'Да, вы можете адаптировать размеры под свои нужды. В чертеже есть все необходимые пропорции и формулы для пересчёта размеров деталей.',
  },
  {
    question: 'Как я получу чертёж после оплаты?',
    answer: 'Сразу после оплаты PDF-файл будет отправлен на вашу электронную почту. Вы также сможете скачать его в личном кабинете. Ссылка на скачивание активна 30 дней.',
  },
  {
    question: 'Можно ли вернуть деньги?',
    answer: 'Да, вы можете запросить возврат в течение 14 дней после покупки, если вы не скачивали файл. Для этого свяжитесь с нами по почте morgunova5018@gmail.com.',
  },
  {
    question: 'Есть ли поддержка при сборке?',
    answer: 'Да! Если у вас возникнут вопросы при сборке, вы можете написать нам в Telegram или на почту. Мы помогаем всем клиентам.',
  },
  {
    question: 'Будут ли новые чертежи?',
    answer: 'Да, мы регулярно добавляем новые модели. Подпишитесь на рассылку, чтобы первыми узнавать о новинках и получать скидки!',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="faq-header">
        <h2>❓ Часто задаваемые вопросы</h2>
        <p>Ответы на самые популярные вопросы о чертежах и сборке</p>
      </div>

      <div className="faq-grid">
        {faqData.map((item, index) => (
          <div
            key={index}
            className={`faq-item ${openIndex === index ? 'active' : ''}`}
            onClick={() => toggleFAQ(index)}
          >
            <div className="faq-question">
              <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
              <h3>{item.question}</h3>
            </div>
            <div className="faq-answer">
              <p>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .faq-section {
          padding: 60px 0 40px 0;
        }

        .faq-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .faq-header h2 {
          font-size: 34px;
          font-weight: 700;
          color: var(--text-primary);
        }

        .faq-header p {
          color: var(--text-secondary);
          font-size: 16px;
          margin-top: 8px;
        }

        .faq-grid {
          display: flex;
          flex-direction: column;
          gap: 12px;
          max-width: 800px;
          margin: 0 auto;
        }

        .faq-item {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: var(--shadow);
        }

        .faq-item:hover {
          border-color: var(--color-accent);
        }

        .faq-item.active {
          border-color: var(--color-accent);
          box-shadow: 0 4px 20px rgba(166, 124, 91, 0.15);
        }

        .faq-question {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 18px 24px;
          transition: background 0.2s;
        }

        .faq-item.active .faq-question {
          background: var(--bg-subscribe);
        }

        .faq-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: var(--color-accent);
          color: white;
          font-size: 18px;
          font-weight: 700;
          flex-shrink: 0;
          transition: transform 0.3s ease;
        }

        .faq-item.active .faq-icon {
          background: var(--color-accent-hover);
        }

        .faq-question h3 {
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
          margin: 0;
        }

        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s ease, padding 0.3s ease;
          padding: 0 24px;
        }

        .faq-item.active .faq-answer {
          max-height: 300px;
          padding: 0 24px 20px 24px;
        }

        .faq-answer p {
          color: var(--text-secondary);
          font-size: 15px;
          line-height: 1.6;
          margin: 0;
        }

        @media (max-width: 600px) {
          .faq-header h2 {
            font-size: 26px;
          }
          .faq-question {
            padding: 14px 16px;
            gap: 12px;
          }
          .faq-question h3 {
            font-size: 14px;
          }
          .faq-answer p {
            font-size: 14px;
          }
          .faq-item.active .faq-answer {
            padding: 0 16px 16px 16px;
          }
        }
      `}</style>
    </section>
  );
}