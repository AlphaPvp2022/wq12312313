import { useEffect, useRef, useState } from 'react';
import { Dna, FileSearch, Scale, Award } from 'lucide-react';

interface Step {
  icon: React.ComponentType<{ className?: string }>;
  number: string;
  title: string;
  description: string;
  details: string[];
}

const steps: Step[] = [
  {
    icon: Dna,
    number: '01',
    title: 'ДНК-Анализ',
    description: 'Лабораторное исследование вашего генетического материала',
    details: [
      'Забор биоматериала в сертифицированной лаборатории',
      'Секвенирование и анализ маркеров происхождения',
      'Определение этнической принадлежности и миграционных путей',
      'Формирование генетического паспорта',
    ],
  },
  {
    icon: FileSearch,
    number: '02',
    title: 'Архивный Поиск',
    description: 'Профессиональная работа с историческими документами',
    details: [
      'Поиск в государственных и церковных архивах',
      'Восстановление родословной до необходимого поколения',
      'Получение архивных справок и метрических записей',
      'Юридическая легализация документов',
    ],
  },
  {
    icon: Scale,
    number: '03',
    title: 'Правовая Подготовка',
    description: 'Формирование безупречного досье для государственных органов',
    details: [
      'Подготовка полного пакета документов',
      'Нотариальное заверение и апостиль',
      'Официальные переводы на нужные языки',
      'Юридическое сопровождение на каждом этапе',
    ],
  },
  {
    icon: Award,
    number: '04',
    title: 'Получение Паспорта',
    description: 'Финальный этап — ваш новый паспорт в руках',
    details: [
      'Подача документов в компетентные органы',
      'Сопровождение процесса рассмотрения',
      'Получение решения о гражданстве',
      'Оформление биометрического паспорта',
    ],
  },
];

export default function Process() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeStep, setActiveStep] = useState<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const updateCanvasSize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    let frame = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const stepWidth = canvas.width / steps.length;

      for (let i = 0; i < steps.length - 1; i++) {
        const startX = stepWidth * i + stepWidth / 2;
        const startY = canvas.height / 2;
        const endX = stepWidth * (i + 1) + stepWidth / 2;
        const endY = canvas.height / 2;

        const progress = (Math.sin(frame * 0.02 + i) + 1) / 2;

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = '#2a2a2a';
        ctx.lineWidth = 2;
        ctx.stroke();

        const gradient = ctx.createLinearGradient(startX, startY, endX, endY);
        gradient.addColorStop(0, 'rgba(180, 155, 110, 0.8)');
        gradient.addColorStop(progress, 'rgba(240, 230, 140, 1)');
        gradient.addColorStop(1, 'rgba(180, 155, 110, 0.2)');

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(startX + (endX - startX) * progress, startY + (endY - startY) * progress);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 3;
        ctx.stroke();

        const particleX = startX + (endX - startX) * progress;
        const particleY = startY + (endY - startY) * progress;

        const particleGradient = ctx.createRadialGradient(
          particleX,
          particleY,
          0,
          particleX,
          particleY,
          8
        );
        particleGradient.addColorStop(0, 'rgba(240, 230, 140, 1)');
        particleGradient.addColorStop(1, 'rgba(240, 230, 140, 0)');

        ctx.beginPath();
        ctx.arc(particleX, particleY, 4, 0, Math.PI * 2);
        ctx.fillStyle = particleGradient;
        ctx.fill();
      }

      frame++;
      requestAnimationFrame(animate);
    };

    animate();

    return () => window.removeEventListener('resize', updateCanvasSize);
  }, []);

  return (
    <section className="py-32 px-6 relative bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="text-sm tracking-[0.3em] text-[#B49B6E] mb-4 uppercase">
            Научная Методология
          </div>
          <h2 className="text-5xl md:text-6xl font-light mb-6 font-serif">
            <span className="text-white">От ДНК до </span>
            <span className="bg-gradient-to-r from-[#B49B6E] to-[#F0E68C] bg-clip-text text-transparent">
              Паспорта
            </span>
          </h2>
          <p className="text-xl text-[#AAAAAA] max-w-2xl mx-auto font-light">
            Четыре этапа на пути к вашему новому гражданству
          </p>
        </div>

        <div className="relative">
          <canvas
            ref={canvasRef}
            className="absolute top-32 left-0 w-full h-2 pointer-events-none hidden md:block"
            style={{ height: '2px' }}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className="relative group cursor-pointer"
                  onMouseEnter={() => setActiveStep(index)}
                  onMouseLeave={() => setActiveStep(null)}
                >
                  <div className="bg-[#161616] border border-[#2a2a2a] p-8 transition-all duration-500 hover:border-[#B49B6E] hover:shadow-[0_0_40px_rgba(180,155,110,0.3)] h-full">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#B49B6E]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-16 h-16 border-2 border-[#B49B6E] rounded-full flex items-center justify-center group-hover:bg-[#B49B6E] transition-colors duration-300">
                          <Icon className="w-8 h-8 text-[#B49B6E] group-hover:text-[#101010] transition-colors duration-300" />
                        </div>
                        <div className="text-5xl font-light text-[#2a2a2a] group-hover:text-[#B49B6E] transition-colors duration-300">
                          {step.number}
                        </div>
                      </div>

                      <h3 className="text-2xl font-light mb-4 text-white group-hover:text-[#F0E68C] transition-colors duration-300">
                        {step.title}
                      </h3>

                      <p className="text-[#AAAAAA] mb-6 leading-relaxed text-sm">
                        {step.description}
                      </p>

                      <div
                        className={`overflow-hidden transition-all duration-500 ${
                          activeStep === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <div className="border-t border-[#2a2a2a] pt-6">
                          <div className="text-xs text-[#B49B6E] mb-3 uppercase tracking-wider">
                            Детали Этапа
                          </div>
                          <ul className="space-y-2">
                            {step.details.map((detail, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-xs text-[#AAAAAA]"
                              >
                                <div className="w-1 h-1 rounded-full bg-[#B49B6E] mt-1.5 flex-shrink-0" />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/4 -right-4 z-20">
                      <div className="w-8 h-0.5 bg-gradient-to-r from-[#B49B6E] to-transparent" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-20 text-center">
          <button className="px-12 py-5 bg-gradient-to-r from-[#B49B6E] to-[#F0E68C] text-[#101010] font-medium tracking-wider uppercase transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(240,230,140,0.5)]">
            Начать Процесс
          </button>
        </div>
      </div>
    </section>
  );
}
