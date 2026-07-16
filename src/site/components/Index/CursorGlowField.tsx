import { useEffect, useRef } from 'react';

// ── TUNABLES ──────────────────────────────────────────────────────────────
// Adjust these to taste. Keep values restrained: if it reads at a glance,
// it is too strong.
const GLOW_RADIUS = 360; // px radius of the soft warm light source
const GLOW_INNER = 'rgba(255, 138, 56, 0.16)'; // deep ember-to-amber core
const GLOW_MID = 'rgba(255, 90, 20, 0.07)'; // warm falloff
const GLOW_OUTER = 'rgba(255, 81, 0, 0.0)'; // fades fully to transparent
const LERP = 0.08; // easing toward cursor per frame (lower = more viscous)
const TEXTURE_TYPE: 'dots' | 'grain' = 'dots'; // revealed structure
const TEXTURE_OPACITY = 0.3; // max opacity of the texture inside the glow
const DOT_SPACING = 30; // px between dots (dots texture)
const DOT_RADIUS = 0.8; // px dot radius (dots texture)
const TEXTURE_PARALLAX = 26; // px the dot grid drifts with the glow position
const TEXTURE_COLOR = '232, 230, 227'; // off-white dots, "r, g, b"
const IDLE_DRIFT_SPEED = 0.00018; // angular speed of the autonomous loop
const IDLE_DRIFT_RADIUS = 0.26; // fraction of min(w,h) the idle glow orbits
// ──────────────────────────────────────────────────────────────────────────

export const CursorGlowField = () => {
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
    const context = ctx;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    const cursorEnabled = hasFinePointer && !prefersReduced;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;

    // Pre-rendered texture tile (off-screen), drawn once, masked at runtime.
    const textureCanvas = document.createElement('canvas');
    const textureCtx = textureCanvas.getContext('2d');

    const buildTexture = () => {
      if (!textureCtx) return;
      textureCanvas.width = Math.max(1, Math.floor(width * dpr));
      textureCanvas.height = Math.max(1, Math.floor(height * dpr));
      textureCtx.setTransform(1, 0, 0, 1, 0, 0);
      textureCtx.scale(dpr, dpr);
      textureCtx.clearRect(0, 0, width, height);

      if (TEXTURE_TYPE === 'dots') {
        textureCtx.fillStyle = `rgb(${TEXTURE_COLOR})`;
        for (let y = DOT_SPACING / 2; y < height; y += DOT_SPACING) {
          for (let x = DOT_SPACING / 2; x < width; x += DOT_SPACING) {
            textureCtx.beginPath();
            textureCtx.arc(x, y, DOT_RADIUS, 0, Math.PI * 2);
            textureCtx.fill();
          }
        }
      } else {
        // Low-opacity grain
        const img = textureCtx.createImageData(
          textureCanvas.width,
          textureCanvas.height
        );
        const data = img.data;
        for (let i = 0; i < data.length; i += 4) {
          const v = Math.random() * 255;
          data[i] = 232;
          data[i + 1] = 230;
          data[i + 2] = 227;
          data[i + 3] = v;
        }
        textureCtx.putImageData(img, 0, 0);
      }
    };

    const setSize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.scale(dpr, dpr);
      buildTexture();
    };
    setSize();

    // Glow position (eased) and target.
    let glowX = width / 2;
    let glowY = height / 2;
    let targetX = width / 2;
    let targetY = height / 2;
    let usingCursor = false;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      usingCursor = true;
    };
    const onPointerLeave = () => {
      usingCursor = false;
    };

    if (cursorEnabled) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      canvas.addEventListener('pointerleave', onPointerLeave);
    }

    const onResize = () => setSize();
    window.addEventListener('resize', onResize);

    const start = performance.now();
    let raf = 0;

    const draw = (now: number) => {
      // Autonomous converging glow target when the cursor isn't driving it.
      if (!usingCursor) {
        const t = (now - start) * IDLE_DRIFT_SPEED;
        const orbit = Math.min(width, height) * IDLE_DRIFT_RADIUS;
        targetX =
          width / 2 + Math.cos(t) * orbit + Math.cos(t * 0.37) * orbit * 0.4;
        targetY =
          height / 2 + Math.sin(t * 0.8) * orbit * 0.6 + Math.sin(t * 0.21) * orbit * 0.3;
      }

      glowX += (targetX - glowX) * LERP;
      glowY += (targetY - glowY) * LERP;

      context.clearRect(0, 0, width, height);

      // 1) Draw the near-invisible texture, then mask it to the glow shape.
      // Subtle parallax: the dot grid drifts slightly with the glow position.
      const parallaxX =
        ((glowX - width / 2) / (width / 2)) * TEXTURE_PARALLAX;
      const parallaxY =
        ((glowY - height / 2) / (height / 2)) * TEXTURE_PARALLAX;
      context.save();
      context.globalAlpha = TEXTURE_OPACITY;
      context.drawImage(textureCanvas, parallaxX, parallaxY, width, height);

      // Mask: keep only what's inside a radial gradient centered on the glow.
      const mask = context.createRadialGradient(
        glowX,
        glowY,
        0,
        glowX,
        glowY,
        GLOW_RADIUS
      );
      mask.addColorStop(0, 'rgba(0,0,0,1)');
      mask.addColorStop(0.55, 'rgba(0,0,0,0.5)');
      mask.addColorStop(1, 'rgba(0,0,0,0)');
      context.globalCompositeOperation = 'destination-in';
      context.globalAlpha = 1;
      context.fillStyle = mask;
      context.fillRect(0, 0, width, height);
      context.restore();

      // 2) Draw the soft warm glow on top (additive, no hard edge).
      context.save();
      context.globalCompositeOperation = 'lighter';
      const warm = context.createRadialGradient(
        glowX,
        glowY,
        0,
        glowX,
        glowY,
        GLOW_RADIUS
      );
      warm.addColorStop(0, GLOW_INNER);
      warm.addColorStop(0.5, GLOW_MID);
      warm.addColorStop(1, GLOW_OUTER);
      context.fillStyle = warm;
      context.beginPath();
      context.arc(glowX, glowY, GLOW_RADIUS, 0, Math.PI * 2);
      context.fill();
      context.restore();

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      if (cursorEnabled) {
        window.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, []);

  return (
    <canvas
      id='index-hero-cursor-glow-canvas'
      ref={canvasRef}
      aria-hidden='true'
      className='pointer-events-none absolute inset-0 z-0 h-full w-full'
    />
  );
};
