import { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  name: string;
  country: string;
  citizenship: string;
  quote: string;
  details: string;
  year: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Дмитрий К.',
    country: 'Россия',
    citizenship: 'Румынское гражданство',
    quote:
      'Благодаря анализу ДНК мы доказали румынские корни моей бабушки. Через 28 месяцев вся моя семья получила паспорта ЕС.',
    details:
      'Процесс был прозрачным на каждом этапе. Команда генетиков и архивистов работала безупречно. Теперь мои дети учатся в Германии с полными правами граждан ЕС.',
    year: '2023',
  },
  {
    name: 'Анна С.',
    country: 'Украина',
    citizenship: 'Молдавское гражданство',
    quote:
      'Я даже не знала о своих молдавских корнях. ДНК-тест открыл историю моей семьи и путь к европейскому паспорту.',
    details:
      'За 14 месяцев мы прошли весь путь от генетического анализа до получения паспорта. Профессионализм команды поражает. Теперь я свободно живу и работаю в Европе.',
    year: '2024',
  },
  {
    name: 'Михаил Р.',
    country: 'Казахстан',
    citizenship: 'Гражданство ОАЭ',
    quote:
      'Резидентство ОАЭ открыло новые горизонты для моего бизнеса. Юридическое сопровождение было на высшем уровне.',
    details:
      'Весь процесс занял 8 месяцев. Прозрачность, конфиденциальность и профессионализм на каждом шаге. Теперь моя компания работает в одном из самых динамичных рынков мира.',
    year: '2023',
  },
  {
    name: 'Екатерина В.',
    country: 'Беларусь',
    citizenship: 'Словацкое гражданство',
    quote:
      'Мой дедушка родился в Чехословакии. Благодаря архивной работе специалистов мы восстановили всю родословную.',
    details:
      'Процесс был долгим, но результат того стоил. Через 22 месяца я получила словацкий паспорт. Теперь живу в Братиславе и работаю по всей Европе.',
    year: '2022',
  },
  {
    name: 'Александр Ж.',
    country: 'Армения',
    citizenship: 'Испанское гражданство',
    quote:
      'Сефардские корни моей семьи были доказаны генетически. Испания — страна моих предков и теперь моя новая родина.',
    details:
      'Команда работала с архивами в трех странах. ДНК-анализ подтвердил происхождение. За 36 месяцев мы получили испанские паспорта для всей семьи.',
    year: '2023',
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-32 px-6 relative bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <div className="text-sm tracking-[0.3em] text-[#B49B6E] mb-4 uppercase">
            Истории Успеха
          </div>
          <h2 className="text-5xl md:text-6xl font-light mb-6 font-serif">
            <span className="text-white">Ваше Будущее </span>
            <span className="bg-gradient-to-r from-[#B49B6E] to-[#F0E68C] bg-clip-text text-transparent">
              Начинается Здесь
            </span>
          </h2>
          <p className="text-xl text-[#AAAAAA] max-w-2xl mx-auto font-light">
            Более 2000 семей уже начали новую жизнь
          </p>
        </div>

        <div className="relative">
          <div className="bg-[#161616] border border-[#B49B6E] p-12 md:p-16 relative overflow-hidden">
            <div className="absolute top-8 left-8 opacity-10">
              <Quote className="w-24 h-24 text-[#B49B6E]" />
            </div>

            <div className="relative z-10">
              <div className="mb-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 border-2 border-[#B49B6E] rounded-full flex items-center justify-center">
                    <div className="text-2xl font-light text-[#B49B6E]">
                      {current.name.charAt(0)}
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-light text-white mb-1">{current.name}</div>
                    <div className="text-sm text-[#AAAAAA]">
                      {current.country} → {current.citizenship}
                    </div>
                  </div>
                  <div className="ml-auto text-[#B49B6E] text-sm">{current.year}</div>
                </div>

                <blockquote className="text-2xl md:text-3xl font-light text-white leading-relaxed mb-6 font-serif">
                  "{current.quote}"
                </blockquote>

                <p className="text-[#AAAAAA] leading-relaxed">{current.details}</p>
              </div>

              <div className="flex items-center justify-between pt-8 border-t border-[#2a2a2a]">
                <div className="flex gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentIndex(index);
                        setIsAutoPlaying(false);
                      }}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentIndex
                          ? 'bg-[#F0E68C] w-8'
                          : 'bg-[#2a2a2a] hover:bg-[#B49B6E]'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={prev}
                    className="w-12 h-12 border border-[#B49B6E] flex items-center justify-center hover:bg-[#B49B6E] hover:text-[#101010] transition-all duration-300 group"
                  >
                    <ChevronLeft className="w-6 h-6 text-[#B49B6E] group-hover:text-[#101010]" />
                  </button>
                  <button
                    onClick={next}
                    className="w-12 h-12 border border-[#B49B6E] flex items-center justify-center hover:bg-[#B49B6E] hover:text-[#101010] transition-all duration-300 group"
                  >
                    <ChevronRight className="w-6 h-6 text-[#B49B6E] group-hover:text-[#101010]" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-[#161616] border border-[#2a2a2a] p-6">
              <div className="text-4xl font-light text-[#F0E68C] mb-2">98%</div>
              <div className="text-sm text-[#AAAAAA] uppercase tracking-wider">
                Успешность
              </div>
            </div>
            <div className="bg-[#161616] border border-[#2a2a2a] p-6">
              <div className="text-4xl font-light text-[#F0E68C] mb-2">2000+</div>
              <div className="text-sm text-[#AAAAAA] uppercase tracking-wider">Клиентов</div>
            </div>
            <div className="bg-[#161616] border border-[#2a2a2a] p-6">
              <div className="text-4xl font-light text-[#F0E68C] mb-2">5</div>
              <div className="text-sm text-[#AAAAAA] uppercase tracking-wider">Стран</div>
            </div>
            <div className="bg-[#161616] border border-[#2a2a2a] p-6">
              <div className="text-4xl font-light text-[#F0E68C] mb-2">18</div>
              <div className="text-sm text-[#AAAAAA] uppercase tracking-wider">Лет</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
