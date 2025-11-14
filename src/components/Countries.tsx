import { useState, useRef, useEffect } from 'react';
import { MapPin, Clock, Users } from 'lucide-react';

interface Country {
  name: string;
  nameRu: string;
  description: string;
  requirements: string;
  timeframe: string;
  success: string;
  benefits: string[];
}

const countries: Country[] = [
  {
    name: 'Moldova',
    nameRu: 'Молдова',
    description: 'Быстрое получение гражданства ЕС через молдавские корни',
    requirements: 'Предки из Бессарабии до 1940 года',
    timeframe: '12-18 месяцев',
    success: '96%',
    benefits: ['Безвизовый въезд в ЕС', 'Низкие налоги', 'Второе гражданство'],
  },
  {
    name: 'UAE',
    nameRu: 'ОАЭ',
    description: 'Престижное резидентство в сердце Ближнего Востока',
    requirements: 'Инвестиции или особые навыки',
    timeframe: '6-12 месяцев',
    success: '99%',
    benefits: ['Нулевой налог на доходы', 'Премиальная инфраструктура', 'Безопасность'],
  },
  {
    name: 'Romania',
    nameRu: 'Румыния',
    description: 'Гражданство ЕС через румынское происхождение',
    requirements: 'Румынские предки до 1940 года',
    timeframe: '24-36 месяцев',
    success: '94%',
    benefits: ['Полные права в ЕС', 'Доступ к образованию', 'Свобода передвижения'],
  },
  {
    name: 'Slovakia',
    nameRu: 'Словакия',
    description: 'Европейский паспорт через словацкие корни',
    requirements: 'Предки из Чехословакии',
    timeframe: '18-24 месяца',
    success: '92%',
    benefits: ['Центр Европы', 'Качественная медицина', 'Стабильная экономика'],
  },
  {
    name: 'Spain',
    nameRu: 'Испания',
    description: 'Средиземноморское гражданство и образ жизни',
    requirements: 'Испанские или сефардские корни',
    timeframe: '24-48 месяцев',
    success: '90%',
    benefits: ['Теплый климат', 'Высокое качество жизни', 'Культурное наследие'],
  },
];

export default function Countries() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || hoveredIndex === null) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    let frame = 0;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const startX = 50;
      const startY = canvas.height / 2;
      const endX = canvas.width - 50;
      const endY = canvas.height / 2;

      for (let i = 0; i < 3; i++) {
        const offset = Math.sin(frame * 0.05 + i * 0.5) * 20;

        ctx.beginPath();
        ctx.moveTo(startX, startY + offset);

        const cp1x = startX + (endX - startX) * 0.3;
        const cp1y = startY + offset + Math.sin(frame * 0.03) * 30;
        const cp2x = startX + (endX - startX) * 0.7;
        const cp2y = startY + offset - Math.sin(frame * 0.03) * 30;

        ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, endX, endY + offset);

        const gradient = ctx.createLinearGradient(startX, startY, endX, endY);
        gradient.addColorStop(0, 'rgba(180, 155, 110, 0)');
        gradient.addColorStop(0.5, 'rgba(240, 230, 140, 0.6)');
        gradient.addColorStop(1, 'rgba(180, 155, 110, 0)');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      frame++;
      requestAnimationFrame(animate);
    };

    animate();
  }, [hoveredIndex]);

  return (
    <section className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="text-sm tracking-[0.3em] text-[#B49B6E] mb-4 uppercase">
            География Возможностей
          </div>
          <h2 className="text-5xl md:text-6xl font-light mb-6 font-serif">
            <span className="text-white">Пять Путей к </span>
            <span className="bg-gradient-to-r from-[#B49B6E] to-[#F0E68C] bg-clip-text text-transparent">
              Новому Будущему
            </span>
          </h2>
          <p className="text-xl text-[#AAAAAA] max-w-2xl mx-auto font-light">
            Каждая страна — уникальная возможность для вас и вашей семьи
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          {hoveredIndex !== null && (
            <canvas
              ref={canvasRef}
              className="absolute inset-0 pointer-events-none z-0"
              style={{ width: '100%', height: '100%' }}
            />
          )}

          {countries.map((country, index) => (
            <div
              key={country.name}
              className="group relative bg-[#161616] border border-[#2a2a2a] p-8 transition-all duration-500 hover:scale-[1.03] hover:border-[#B49B6E] hover:shadow-[0_0_40px_rgba(180,155,110,0.3)] cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#B49B6E]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-3xl font-light mb-2 text-white group-hover:text-[#F0E68C] transition-colors duration-300">
                      {country.nameRu}
                    </h3>
                    <div className="text-sm text-[#B49B6E] tracking-wider uppercase">
                      {country.name}
                    </div>
                  </div>
                  <div className="text-2xl font-light text-[#B49B6E]">
                    {country.success}
                  </div>
                </div>

                <p className="text-[#AAAAAA] mb-6 leading-relaxed">
                  {country.description}
                </p>

                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#B49B6E] flex-shrink-0 mt-1" />
                    <div>
                      <div className="text-xs text-[#AAAAAA] mb-1 uppercase tracking-wider">
                        Требования
                      </div>
                      <div className="text-white text-sm">{country.requirements}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#B49B6E] flex-shrink-0 mt-1" />
                    <div>
                      <div className="text-xs text-[#AAAAAA] mb-1 uppercase tracking-wider">
                        Сроки
                      </div>
                      <div className="text-white text-sm">{country.timeframe}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-[#B49B6E] flex-shrink-0 mt-1" />
                    <div>
                      <div className="text-xs text-[#AAAAAA] mb-1 uppercase tracking-wider">
                        Успешность
                      </div>
                      <div className="text-white text-sm">
                        {country.success} наших клиентов
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#2a2a2a] pt-6">
                  <div className="text-xs text-[#AAAAAA] mb-3 uppercase tracking-wider">
                    Преимущества
                  </div>
                  <ul className="space-y-2">
                    {country.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-white">
                        <div className="w-1 h-1 rounded-full bg-[#B49B6E]" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="mt-6 w-full py-3 border border-[#B49B6E] text-[#B49B6E] text-sm tracking-wider uppercase transition-all duration-300 group-hover:bg-[#B49B6E] group-hover:text-[#101010]">
                  Узнать Подробнее
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
