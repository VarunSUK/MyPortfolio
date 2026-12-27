import React, { useEffect, useRef } from 'react';

const COLORS = ['#38bdf8', '#818cf8', '#c026d3', '#f472b6'];
const LINK_DISTANCE = 130;

// Drifting nodes joined by lines when they come close, drawn behind the page
const NeuralNetworkBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let nodes = [];
    let frame;

    const draw = () => {
      const { innerWidth: w, innerHeight: h } = window;
      ctx.clearRect(0, 0, w, h);
      nodes.forEach((a, i) => {
        if (!still) {
          a.x = (a.x + a.vx + w) % w;
          a.y = (a.y + a.vy + h) % h;
        }
        for (const b of nodes.slice(i + 1)) {
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance < LINK_DISTANCE) {
            ctx.globalAlpha = 0.35 * (1 - distance / LINK_DISTANCE);
            ctx.strokeStyle = a.color;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 0.6;
        ctx.fillStyle = a.color;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      });
      if (!still) frame = requestAnimationFrame(draw);
    };

    const setup = () => {
      cancelAnimationFrame(frame);
      const { innerWidth: w, innerHeight: h, devicePixelRatio: scale = 1 } = window;
      canvas.width = w * scale;
      canvas.height = h * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      nodes = Array.from({ length: Math.min(80, Math.round((w * h) / 16000)) }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: 1.5 + Math.random() * 2,
        color: COLORS[i % COLORS.length],
      }));
      draw();
    };

    setup();
    window.addEventListener('resize', setup);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', setup);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 h-full w-full" />;
};

export default NeuralNetworkBackground;
