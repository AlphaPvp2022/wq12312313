import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
    }> = [];

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 1,
      });
    }

    const animate = () => {
      ctx.fillStyle = 'rgba(16, 16, 16, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          particle.size * 2
        );
        gradient.addColorStop(0, 'rgba(240, 230, 140, 0.8)');
        gradient.addColorStop(1, 'rgba(180, 155, 110, 0)');

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#101010]/50 to-[#101010] z-10" />

      <div className="relative z-20 text-center px-6 max-w-6xl mx-auto">
        <div className="mb-8 inline-block">
          <div className="text-sm tracking-[0.3em] text-[#AAAAAA] mb-4 uppercase">
            Научный подход к гражданству
          </div>
          <h1 className="text-6xl md:text-8xl font-light mb-6 leading-tight">
            <span className="block text-white font-serif">Ваши Корни —</span>
            <span className="block bg-gradient-to-r from-[#B49B6E] to-[#F0E68C] bg-clip-text text-transparent font-serif">
              Золотой Ключ
            </span>
            <span className="block text-white font-serif">к Будущему</span>
          </h1>
        </div>

        <p className="text-xl md:text-2xl text-[#AAAAAA] font-light max-w-3xl mx-auto mb-12 leading-relaxed">
          Мы используем ДНК-анализ для доказательства вашего права на гражданство
          по происхождению. Научная точность открывает двери в лучшее будущее.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button className="group relative px-10 py-5 bg-gradient-to-r from-[#B49B6E] to-[#F0E68C] text-[#101010] font-medium tracking-wider uppercase overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(240,230,140,0.5)]">
            <span className="relative z-10">Получить Консультацию</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#F0E68C] to-[#B49B6E] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>

          <button className="px-10 py-5 border border-[#B49B6E] text-[#B49B6E] font-medium tracking-wider uppercase transition-all duration-300 hover:bg-[#B49B6E] hover:text-[#101010]">
            Наши Страны
          </button>
        </div>

        <div className="mt-20 text-xs tracking-[0.2em] text-[#AAAAAA] uppercase">
          <div className="mb-4">Доверяют нам</div>
          <div className="flex justify-center gap-12 items-center">
            <div>2000+ клиентов</div>
            <div className="w-px h-4 bg-[#B49B6E]" />
            <div>5 стран</div>
            <div className="w-px h-4 bg-[#B49B6E]" />
            <div>98% успеха</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <ChevronDown className="w-8 h-8 text-[#B49B6E]" />
      </div>
    </section>
  );
}
