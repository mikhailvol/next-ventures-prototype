import { useEffect, useRef } from 'react';

const MeshNodeBadge = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      return;
    }
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const size = 96;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const nodes = Array.from({ length: 9 }, () => ({
      x: Math.random() * size,
      y: Math.random() * size,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
    }));

    let raf = 0;
    const draw = () => {
      ctx!.clearRect(0, 0, size, size);

      nodes.forEach(n => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 8 || n.x > size - 8) n.vx *= -1;
        if (n.y < 8 || n.y > size - 8) n.vy *= -1;
      });

      ctx!.strokeStyle = 'rgba(217, 216, 214, 0.35)';
      ctx!.lineWidth = 0.5;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 38) {
            ctx!.globalAlpha = 1 - dist / 38;
            ctx!.beginPath();
            ctx!.moveTo(nodes[i].x, nodes[i].y);
            ctx!.lineTo(nodes[j].x, nodes[j].y);
            ctx!.stroke();
          }
        }
      }
      ctx!.globalAlpha = 1;

      ctx!.fillStyle = 'rgb(217, 216, 214)';
      nodes.forEach(n => {
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, 1.4, 0, Math.PI * 2);
        ctx!.fill();
      });

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      id='contact-cta-badge'
      className='mx-auto mb-12 md:mb-16 w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center border border-default/40 bg-subtle/40'
      aria-hidden='true'
    >
      <canvas
        id='contact-cta-badge-canvas'
        ref={canvasRef}
        style={{ width: '96px', height: '96px' }}
        className='w-full h-full'
      />
    </div>
  );
};

const BreathingMeshField = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      return;
    }
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const setSize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx!.setTransform(1, 0, 0, 1, 0, 0);
      ctx!.scale(dpr, dpr);
    };
    setSize();

    let nodes = Array.from({ length: 70 }, () => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
      };
    });

    const onResize = () => {
      setSize();
      const rect = canvas.getBoundingClientRect();
      nodes = nodes.map(n => ({
        ...n,
        x: Math.min(n.x, rect.width),
        y: Math.min(n.y, rect.height),
      }));
    };
    window.addEventListener('resize', onResize);

    let raf = 0;
    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      ctx!.clearRect(0, 0, rect.width, rect.height);

      nodes.forEach(n => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > rect.width) n.vx *= -1;
        if (n.y < 0 || n.y > rect.height) n.vy *= -1;
      });

      ctx!.strokeStyle = 'rgba(217, 216, 214, 0.18)';
      ctx!.lineWidth = 0.5;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx!.globalAlpha = (1 - dist / 140) * 0.5;
            ctx!.beginPath();
            ctx!.moveTo(nodes[i].x, nodes[i].y);
            ctx!.lineTo(nodes[j].x, nodes[j].y);
            ctx!.stroke();
          }
        }
      }
      ctx!.globalAlpha = 1;

      ctx!.fillStyle = 'rgba(217, 216, 214, 0.6)';
      nodes.forEach(n => {
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, 1.2, 0, Math.PI * 2);
        ctx!.fill();
      });

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      id='contact-cta-mesh-canvas'
      ref={canvasRef}
      aria-hidden='true'
      className='absolute inset-0 w-full h-full pointer-events-none opacity-90'
    />
  );
};

export const CTASection = () => {
  return (
    <section
      id='contact-cta-section'
      aria-labelledby='contact-cta-headline'
      className='relative bg-canvas text-default overflow-hidden'
      style={{ paddingTop: '128px', paddingBottom: '128px' }}
    >
      <BreathingMeshField />

      <div
        id='contact-cta-container'
        className='relative w-full max-w-[1200px] mx-auto px-6 md:px-12 lg:px-[8.3%] z-10'
      >
        <MeshNodeBadge />

        <h2
          id='contact-cta-headline'
          className='text-center text-strong'
          style={{
            fontSize: 'clamp(36px, 6vw, 65px)',
            fontWeight: 360,
            lineHeight: 1.1,
            letterSpacing: '0.65px',
          }}
        >
          Send us your deck
        </h2>

        <p
          className='text-center text-default/80 max-w-2xl mx-auto'
          style={{
            marginTop: '40px',
            fontSize: '16px',
            fontWeight: 400,
            lineHeight: 1.5,
            letterSpacing: '0.16px',
          }}
        >
          We read every founder note that arrives. If you are building across
          prevention, care, diagnostics, or the infrastructure that connects
          them, we want to hear what you are seeing on the ground.
        </p>

        <div
          className='flex items-center justify-center'
          style={{ marginTop: '56px' }}
        >
          <a
            href='#contact'
            className='inline-flex items-center justify-center bg-accent text-on-accent hover:brightness-110 transition-[filter] duration-200 ease-out no-underline hover:no-underline'
            style={{
              padding: '20px 36px',
              borderRadius: '40px',
              fontSize: '16px',
              fontWeight: 480,
              letterSpacing: '0.16px',
            }}
          >
            Start a conversation
          </a>
        </div>

        <p
          className='text-center text-default mx-auto'
          style={{
            marginTop: '32px',
            fontSize: '12px',
            fontWeight: 400,
            lineHeight: 1.5,
            letterSpacing: '0.24px',
          }}
        >
          Replies from a partner, usually within five business days.
        </p>
      </div>
    </section>
  );
};