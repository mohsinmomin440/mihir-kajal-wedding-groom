import { useCallback, useEffect, useRef, useState } from 'react';
import { TARGET_WEDDING_DATE } from '../data/inviteData';

const FOIL_SIZE = 312;
/** Wide brush + low threshold: about one relaxed swipe across the moon reveals the date */
const BRUSH_RADIUS = 44;
const REVEAL_RATIO = 0.3;
const CELL = 12;

/** Centres of the coarse grid cells inside the moon, used to track progress without reading pixels back */
const MOON_CELLS: Array<[number, number]> = [];
for (let y = CELL / 2; y < FOIL_SIZE; y += CELL) {
  for (let x = CELL / 2; x < FOIL_SIZE; x += CELL) {
    if (Math.hypot(x - FOIL_SIZE / 2, y - FOIL_SIZE / 2) <= FOIL_SIZE * 0.46) MOON_CELLS.push([x, y]);
  }
}

interface SaveTheDateSectionProps {
  onRevealBurst: () => void;
}

function formatTwo(n: number) {
  return String(Math.max(0, n)).padStart(2, '0');
}

function getCountdown() {
  const diff = Math.max(0, TARGET_WEDDING_DATE - Date.now());
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff / 3_600_000) % 24);
  const mins = Math.floor((diff / 60_000) % 60);
  const secs = Math.floor((diff / 1_000) % 60);
  return {
    days: String(days),
    hours: formatTwo(hours),
    mins: formatTwo(mins),
    secs: formatTwo(secs),
  };
}

/**
 * Interactive "Save the Date" scratch-off new moon + live lunar-phase countdown.
 */
export function SaveTheDateSection({ onRevealBurst }: SaveTheDateSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const clearedRef = useRef<Set<number>>(new Set());
  const revealedRef = useRef(false);
  const [revealed, setRevealed] = useState(false);
  const [countdown, setCountdown] = useState(getCountdown);

  // Live countdown tick
  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Draw dark new-moon scratch foil once fonts & canvas are ready
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const paintFoil = () => {
      const size = FOIL_SIZE;
      canvas.width = size;
      canvas.height = size;
      const cx = size / 2;
      const cy = size / 2;

      const grad = ctx.createRadialGradient(size * 0.36, size * 0.32, 12, cx, cy, size * 0.54);
      grad.addColorStop(0, '#221c54');
      grad.addColorStop(0.6, '#15113b');
      grad.addColorStop(1, '#0d0a27');
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);

      // Subtle lunar craters matching reference foil texture
      const craters: Array<[number, number, number, number]> = [
        [108, 92, 16, 0.38],
        [192, 86, 11, 0.32],
        [214, 122, 18, 0.35],
        [92, 152, 12, 0.3],
        [164, 198, 22, 0.42],
        [124, 212, 14, 0.36],
        [198, 210, 9, 0.32],
        [136, 74, 8, 0.28],
        [228, 174, 11, 0.28],
        [76, 194, 7, 0.26],
      ];
      for (const [x, y, r, alpha] of craters) {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(9, 7, 28, ${alpha})`;
        ctx.fill();
      }

      // Faint starlight grain
      ctx.fillStyle = 'rgba(248, 242, 228, 0.12)';
      for (let i = 0; i < 60; i++) {
        const rx = ((i * 73) % 280) + 16;
        const ry = ((i * 137) % 280) + 16;
        ctx.fillRect(rx, ry, 1.2, 1.2);
      }

      // Double hairline rim
      ctx.strokeStyle = 'rgba(226, 184, 102, 0.48)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, size / 2 - 4, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(248, 242, 228, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, size / 2 - 11, 0, Math.PI * 2);
      ctx.stroke();

      // Foil prompt text
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#f8f2e4';
      ctx.font = 'italic 26px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('Scratch the moon', cx, cy - 12);

      ctx.fillStyle = '#e2b866';
      ctx.font = '400 12px "Marcellus", "Times New Roman", serif';
      const label = 'TO REVEAL THE DATE'.split('').join('\u200A');
      ctx.fillText(label, cx, cy + 20);
    };

    paintFoil();
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (clearedRef.current.size === 0) paintFoil();
      });
    }
  }, []);

  const triggerReveal = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    drawingRef.current = false;
    setRevealed(true);
    onRevealBurst();
  }, [onRevealBurst]);

  const scratchTo = (points: Array<{ clientX: number; clientY: number }>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || revealedRef.current) return;

    const rect = canvas.getBoundingClientRect();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = BRUSH_RADIUS * 2;

    for (const pt of points) {
      const x = ((pt.clientX - rect.left) / rect.width) * FOIL_SIZE;
      const y = ((pt.clientY - rect.top) / rect.height) * FOIL_SIZE;
      const from = lastPtRef.current ?? { x, y };

      ctx.beginPath();
      if (from.x === x && from.y === y) {
        ctx.arc(x, y, BRUSH_RADIUS, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      }

      // Mark every cell within brush reach of this stroke segment
      const sx = x - from.x;
      const sy = y - from.y;
      const lenSq = sx * sx + sy * sy || 1;
      MOON_CELLS.forEach(([cx, cy], i) => {
        const t = Math.min(1, Math.max(0, ((cx - from.x) * sx + (cy - from.y) * sy) / lenSq));
        if (Math.hypot(cx - from.x - t * sx, cy - from.y - t * sy) <= BRUSH_RADIUS) {
          clearedRef.current.add(i);
        }
      });

      lastPtRef.current = { x, y };
    }

    if (clearedRef.current.size / MOON_CELLS.length >= REVEAL_RATIO) triggerReveal();
  };

  return (
    <section className="panel rv" aria-label="Wedding date">
      <p className="eyebrow std-eyebrow">Save the Date</p>

      <div className="scratch" id="scratch">
        <div className="date-reveal" aria-live="polite">
          <span className="weekday">Tuesday</span>
          <span className="day">16</span>
          <span className="month">FEBRUARY 2027</span>
        </div>

        <canvas
          ref={canvasRef}
          id="foil"
          role="img"
          aria-label="A dark new moon. Scratch it to reveal the date"
          className={revealed ? 'done' : undefined}
          onPointerDown={(e) => {
            if (revealed) return;
            drawingRef.current = true;
            lastPtRef.current = null;
            e.currentTarget.setPointerCapture(e.pointerId);
            scratchTo([e]);
          }}
          onPointerMove={(e) => {
            if (!drawingRef.current || revealed) return;
            // Use every touch sample the browser batched into this frame, so fast swipes stay smooth
            const batched = e.nativeEvent.getCoalescedEvents?.() ?? [];
            scratchTo(batched.length > 0 ? batched : [e]);
          }}
          onPointerUp={() => {
            drawingRef.current = false;
            lastPtRef.current = null;
          }}
          onPointerCancel={() => {
            drawingRef.current = false;
            lastPtRef.current = null;
          }}
        />
      </div>

      <button
        className="reveal-link"
        id="revealAll"
        type="button"
        hidden={revealed}
        onClick={triggerReveal}
      >
        Can&apos;t scratch? Tap here to reveal
      </button>

      <div className="countdown" aria-label="Countdown to the wedding">
        <div>
          <b id="cdD">{countdown.days}</b>
          <span>Days</span>
        </div>
        <div>
          <b id="cdH">{countdown.hours}</b>
          <span>Hours</span>
        </div>
        <div>
          <b id="cdM">{countdown.mins}</b>
          <span>Mins</span>
        </div>
        <div>
          <b id="cdS">{countdown.secs}</b>
          <span>Secs</span>
        </div>
      </div>
    </section>
  );
}
