import { useEffect, useRef } from 'react';

export default function Preloader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 200;
    canvas.height = 200;

    let rotation = 0;

    const drawDNAHelix = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(rotation);

      const gradient = ctx.createLinearGradient(-50, -50, 50, 50);
      gradient.addColorStop(0, '#B49B6E');
      gradient.addColorStop(1, '#F0E68C');

      for (let i = 0; i < 20; i++) {
        const y = -80 + i * 8;
        const offset = Math.sin((rotation + i * 0.5)) * 30;

        ctx.beginPath();
        ctx.arc(-offset, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(offset, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(-offset, y);
        ctx.lineTo(offset, y);
        ctx.strokeStyle = 'rgba(180, 155, 110, 0.3)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      ctx.restore();
      rotation += 0.02;
      requestAnimationFrame(drawDNAHelix);
    };

    drawDNAHelix();
  }, []);

  return (
    <div className="fixed inset-0 bg-[#101010] flex items-center justify-center z-50">
      <div className="text-center">
        <canvas
          ref={canvasRef}
          className="mb-8 mx-auto animate-pulse"
        />
        <div className="text-2xl font-light tracking-[0.3em] bg-gradient-to-r from-[#B49B6E] to-[#F0E68C] bg-clip-text text-transparent">
          LOADING
        </div>
      </div>
    </div>
  );
}
