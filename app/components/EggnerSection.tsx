'use client';

import Image from 'next/image';

const eggnerCombinations = [
  {
    id: 1,
    title: 'Ангора серая + Дуб Каселла',
    subtitle: 'Сдержанный и элегантный контраст',
    color1: '/images/egger/angora.jpg',
    label1: 'Ангора серая',
    color2: '/images/egger/kasella.jpeg',
    label2: 'Дуб Каселла',
    tag: '🌿 Классика',
  },
  {
    id: 2,
    title: 'Дуб Кунео + красно-коричневый',
    subtitle: 'Теплый и естественный союз',
    color1: '/images/egger/dubkuneo.jpg',
    label1: 'Дуб Кунео',
    color2: '/images/egger/krasnokorich.jpg',
    label2: 'Красно-коричневый',
    tag: '✨ Светлый',
  },
  {
    id: 3,
    title: 'Боливар коричневый + Бежевый нежный',
    subtitle: 'Благородный и строгий стиль',
    color1: '/images/egger/bolivar.jpg',
    label1: 'Боливар коричневый',
    color2: '/images/egger/bege.png',
    label2: 'Бежевый нежный',
    tag: '🖤 Новинки 2026',
  },
  {
    id: 4,
    title: 'Дуб Веченца + Серая галька',
    subtitle: 'Тёплый и уютный интерьер',
    color1: '/images/egger/vechenza.png',
    label1: 'Дуб Веченца',
    color2: '/images/egger/seraiagalka.jpg',
    label2: 'Серая галька',
    tag: '🤎 Уют',
  },
];

export default function EggnerSection() {
  return (
    <section className="eggner-section" id="eggner">
      <div className="section-header">
        <h2>🎨 Удачные сочетания <span>Эггер</span></h2>
        <p>Вдохновляйтесь готовыми комбинациями цветов и текстур для вашей мебели</p>
      </div>
      <div className="eggner-grid">
        {eggnerCombinations.map((item) => (
          <div key={item.id} className="eggner-card">
            <div className="pair-title">{item.title}</div>
            <div className="pair-subtitle">{item.subtitle}</div>
            <div className="pair-images">
              <div className="pair-item">
                <Image src={item.color1} alt={item.label1} width={300} height={300} />
                <div className="pair-label">{item.label1}</div>
              </div>
              <div className="pair-item">
                <Image src={item.color2} alt={item.label2} width={300} height={300} />
                <div className="pair-label">{item.label2}</div>
              </div>
            </div>
            <span className="pair-tag">{item.tag}</span>
          </div>
        ))}
      </div>
    </section>
  );
}