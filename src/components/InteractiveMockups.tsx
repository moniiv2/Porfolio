import React, { useEffect, useRef, useState } from 'react';
import { FaIcon } from './FaIcon';
import { ASSETS } from '../data/portfolioData';

/* -----------------------------------------------------------
   1. FLASHLEARN — Interactive Flippable Study Card Deck
----------------------------------------------------------- */
const FLASH_CARDS = [
  {
    front: 'What powers PDF text extraction inside FlashLearn?',
    back: 'pdfjs-dist parses uploaded lecture slides right in the browser before Gemini generates Q&A cards!',
    tag: 'PDF.JS',
    bg: '#F7F6F2',
    accent: '#3157D5',
  },
  {
    front: 'How are student decks kept private & synced?',
    back: 'Firebase Auth (Google sign-in) + explicit Firestore security rules scoped per user UID.',
    tag: 'FIREBASE',
    bg: '#F6CB43',
    accent: '#171512',
  },
  {
    front: 'What happens if the Wi-Fi drops mid-revision?',
    back: 'FlashLearn ships as an installable PWA with vite-plugin-pwa and a live OfflineIndicator.',
    tag: 'PWA MODE',
    bg: '#A9DDC6',
    accent: '#171512',
  },
];

export const FlashLearnMockup: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const current = FLASH_CARDS[index];

  const nextCard = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFlipped(false);
    setIndex((i) => (i + 1) % FLASH_CARDS.length);
  };

  return (
    <div
      className={`relative w-full border-2 border-[#171512] bg-[#FAF9F4] overflow-hidden shadow-brutal ${
        compact ? 'p-4' : 'p-5 md:p-6'
      }`}
    >
      {/* Blueprint ruled corner accent */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, transparent 0 23px, rgba(49,87,213,0.1) 23px 24px)',
        }}
      />

      {/* Top mini app bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b-2 border-[#171512]">
        <div className="flex items-center gap-2">
          <img
            src={ASSETS.flashlearnLogo}
            alt="FlashLearn logo"
            className="w-7 h-7 object-cover border-2 border-[#171512] bg-white"
          />
          <span className="font-display text-lg tracking-wide text-[#171512]">
            FLASHLEARN!
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="px-2 py-0.5 border border-[#171512] bg-[#A9DDC6] font-mono-meta text-[10px] font-semibold">
            PWA READY
          </span>
          <span className="px-2 py-0.5 border border-[#171512] bg-[#F04C91] text-[#F7F6F2] font-mono-meta text-[10px] font-semibold">
            {index + 1}/{FLASH_CARDS.length}
          </span>
        </div>
      </div>

      {/* Stacked visual cards */}
      <div className="relative z-10 mt-5 mb-4 min-h-[175px] md:min-h-[195px]">
        <div
          aria-hidden="true"
          className="absolute inset-x-3 top-2 bottom-0 border-2 border-[#171512] bg-[#3157D5] rotate-2"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-1.5 top-1 bottom-0.5 border-2 border-[#171512] bg-[#F04C91] -rotate-1"
        />

        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="relative w-full h-full min-h-[170px] md:min-h-[190px] text-left border-2 border-[#171512] p-5 flex flex-col justify-between cursor-pointer transition-transform duration-200 hover:-translate-y-0.5"
          style={{ backgroundColor: current.bg }}
          aria-label="Flip flashcard preview"
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className="px-2 py-0.5 border border-[#171512] font-mono-meta text-[10px] font-semibold"
              style={{
                backgroundColor: current.accent,
                color: current.accent === '#171512' ? '#F6CB43' : '#F7F6F2',
              }}
            >
              {flipped ? 'ANSWER' : current.tag}
            </span>
            <span className="font-hand text-base text-[#171512] flex items-center gap-1">
              <FaIcon name="wand-sparkles" size={11} />
              {flipped ? 'got it!' : 'click to flip'}
            </span>
          </div>

          <p className="font-sans-editorial text-lg md:text-xl font-bold leading-snug text-[#171512] py-3">
            {flipped ? current.back : current.front}
          </p>

          <div className="flex items-center justify-between text-[11px] font-mono-meta text-[#3c3832]">
            <span>CS-401 DECK</span>
            <span className="underline decoration-2 decoration-[#3157D5]">
              {flipped ? 'SHOW QUESTION' : 'REVEAL →'}
            </span>
          </div>
        </button>
      </div>

      {/* Bottom progress & next control */}
      <div className="relative z-10 flex items-center justify-between gap-3 pt-2">
        <div className="flex-1 h-3 border-2 border-[#171512] bg-white overflow-hidden">
          <div
            className="h-full bg-[#3157D5] transition-all duration-300"
            style={{ width: `${((index + 1) / FLASH_CARDS.length) * 100}%` }}
          />
        </div>
        <button
          type="button"
          onClick={nextCard}
          className="px-3 py-1 border-2 border-[#171512] bg-[#171512] text-[#F6CB43] font-mono-meta text-[11px] font-semibold hover:bg-[#3157D5] hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
        >
          NEXT <FaIcon name="arrow-right" size={10} />
        </button>
      </div>
    </div>
  );
};

/* -----------------------------------------------------------
   2. SKY SCRAMBLER — Live Animated Pixel-Art Biplane + Voice Wave
----------------------------------------------------------- */
export const SkyScramblerMockup: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [voiceBoost, setVoiceBoost] = useState(48);
  const boostRef = useRef(voiceBoost);
  boostRef.current = voiceBoost;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let t = 0;
    const clouds = [
      { x: 60, y: 42, w: 68, s: 0.45 },
      { x: 240, y: 88, w: 54, s: 0.35 },
      { x: 370, y: 36, w: 80, s: 0.5 },
      { x: 140, y: 158, w: 62, s: 0.6 },
    ];
    const birds = [
      { x: 320, y: 65, s: 1.55 },
      { x: 460, y: 128, s: 1.9 },
    ];

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const drawPixelPlane = (px: number, py: number) => {
      const p = 4; // pixel block size
      // shadow fuselage
      ctx.fillStyle = '#171512';
      ctx.fillRect(px + p, py + p * 2, p * 9, p * 2);
      // body yellow/red
      ctx.fillStyle = '#F6CB43';
      ctx.fillRect(px + p, py + p, p * 8, p * 3);
      ctx.fillStyle = '#F04C91';
      ctx.fillRect(px + p * 2, py, p * 5, p); // top wing
      ctx.fillRect(px + p * 2, py + p * 4, p * 5, p); // bottom wing
      ctx.fillRect(px, py - p, p * 2, p * 2); // tail fin
      // cockpit glass
      ctx.fillStyle = '#A9DDC6';
      ctx.fillRect(px + p * 5, py + p, p * 2, p);
      // spinning propeller
      ctx.fillStyle = Math.floor(t * 0.5) % 2 === 0 ? '#F7F6F2' : '#171512';
      ctx.fillRect(px + p * 9, py - (Math.floor(t * 0.5) % 2) * p, p, p * 5);
    };

    const drawCloud = (cx: number, cy: number, cw: number) => {
      ctx.fillStyle = 'rgba(247,246,242,0.92)';
      ctx.fillRect(cx, cy + 8, cw, 14);
      ctx.fillRect(cx + 12, cy, cw - 24, 10);
      ctx.fillStyle = 'rgba(23,21,18,0.12)';
      ctx.fillRect(cx + 2, cy + 20, cw - 4, 4);
    };

    const drawBird = (bx: number, by: number, flap: boolean) => {
      ctx.fillStyle = '#171512';
      ctx.fillRect(bx, by, 12, 8);
      ctx.fillStyle = '#F6CB43';
      ctx.fillRect(bx - 4, by + 3, 4, 3);
      ctx.fillStyle = '#F04C91';
      ctx.fillRect(bx + 4, flap ? by - 6 : by + 6, 8, 5);
    };

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      t += 1;

      // Sky background
      ctx.fillStyle = '#3157D5';
      ctx.fillRect(0, 0, w, h);

      // Subtle retro pixel scanlines
      ctx.fillStyle = 'rgba(23, 21, 18, 0.08)';
      for (let y = 0; y < h; y += 6) {
        ctx.fillRect(0, y, w, 1);
      }

      // Horizon band
      ctx.fillStyle = '#4B72EB';
      ctx.fillRect(0, h - 68, w, 28);
      ctx.fillStyle = '#A9DDC6';
      ctx.fillRect(0, h - 40, w, 10);

      // Move clouds
      for (const c of clouds) {
        if (!reduced) c.x -= c.s;
        if (c.x + c.w < -10) c.x = w + 10;
        drawCloud(Math.round(c.x), c.y, c.w);
      }

      // Move birds
      for (const b of birds) {
        if (!reduced) b.x -= b.s;
        if (b.x < -20) {
          b.x = w + 25;
          b.y = 35 + ((t * 17) % 110);
        }
        drawBird(Math.round(b.x), Math.round(b.y), Math.floor(t / 10) % 2 === 0);
      }

      // Plane responds to voiceBoost slider (higher boost = climbs higher!)
      const level = boostRef.current / 100;
      const targetY = h - 90 - level * 115 + Math.sin(t * 0.08) * (reduced ? 0 : 4);
      drawPixelPlane(72, Math.round(targetY));

      // Soundwave bar at bottom
      ctx.fillStyle = '#171512';
      ctx.fillRect(0, h - 32, w, 32);
      const bars = 30;
      for (let i = 0; i < bars; i++) {
        const wave = Math.abs(Math.sin(t * 0.14 + i * 0.45));
        const barH = Math.max(4, Math.round((wave * 0.65 + 0.35) * level * 24));
        ctx.fillStyle = i % 3 === 0 ? '#F6CB43' : i % 3 === 1 ? '#A9DDC6' : '#F04C91';
        ctx.fillRect(10 + i * 14, h - 6 - barH, 9, barH);
      }

      if (!reduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="border-2 border-[#171512] bg-[#171512] p-2 shadow-brutal">
      <div className="flex items-center justify-between px-2 pb-2 text-[#F7F6F2] font-mono-meta text-[10px]">
        <span className="flex items-center gap-1.5">
          <FaIcon name="microphone" size={10} className="text-[#A9DDC6]" />
          MIC DEMO · DRAG TO CLIMB
        </span>
        <span className="text-[#F6CB43]">{voiceBoost}% INPUT</span>
      </div>

      <canvas
        ref={canvasRef}
        width={440}
        height={240}
        className="w-full h-auto block border border-[#F7F6F2]/25"
        style={{ imageRendering: 'pixelated' }}
      />

      <div className="mt-2 px-2 py-1.5 bg-[#22201C] border border-[#F7F6F2]/15 flex items-center gap-3">
        <span className="font-mono-meta text-[10px] text-[#A9DDC6] whitespace-nowrap">
          HUM LEVEL
        </span>
        <input
          type="range"
          min={8}
          max={96}
          value={voiceBoost}
          onChange={(e) => setVoiceBoost(Number(e.target.value))}
          className="w-full accent-[#F6CB43] cursor-pointer"
          aria-label="Simulate voice volume to lift the pixel biplane"
        />
      </div>
    </div>
  );
};

/* -----------------------------------------------------------
   3. SNAKE GAME — Live Bioluminescent Canvas with Real Themes
----------------------------------------------------------- */
const SNAKE_THEMES = {
  neon: {
    name: 'Neon',
    bg: '#090e1c',
    dot: 'rgba(56, 189, 248, 0.22)',
    head: '#34d399',
    body: '#06b6d4',
    food: '#fb7185',
    bonus: '#fbbf24',
    swatch: '#34d399',
  },
  sakura: {
    name: 'Sakura',
    bg: '#190d22',
    dot: 'rgba(244, 114, 182, 0.24)',
    head: '#f9a8d4',
    body: '#f472b6',
    food: '#fb923c',
    bonus: '#fef08a',
    swatch: '#f472b6',
  },
  solar: {
    name: 'Solar',
    bg: '#160b07',
    dot: 'rgba(251, 146, 60, 0.24)',
    head: '#fde047',
    body: '#f97316',
    food: '#2dd4bf',
    bonus: '#f8fafc',
    swatch: '#f97316',
  },
  retro: {
    name: 'CRT',
    bg: '#041208',
    dot: 'rgba(74, 222, 128, 0.25)',
    head: '#86efac',
    body: '#22c55e',
    food: '#ef4444',
    bonus: '#facc15',
    swatch: '#22c55e',
  },
} as const;

type SnakeThemeKey = keyof typeof SNAKE_THEMES;

export const SnakeGameMockup: React.FC = () => {
  const [themeKey, setThemeKey] = useState<SnakeThemeKey>('neon');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(SNAKE_THEMES[themeKey]);
  const drawRef = useRef<(() => void) | null>(null);
  themeRef.current = SNAKE_THEMES[themeKey];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cols = 20;
    const rows = 12;
    const cell = 20;
    // Pre-computed looping scenic path
    const loop: Array<[number, number]> = [
      [3, 3],[4, 3],[5, 3],[6, 3],[7, 3],[8, 3],[9, 3],[10, 3],[11, 3],[12, 3],[13, 3],[14, 3],[15, 3],[16, 3],
      [16, 4],[16, 5],[16, 6],[16, 7],[16, 8],
      [15, 8],[14, 8],[13, 8],[12, 8],[11, 8],[10, 8],[10, 7],[10, 6],[9, 6],[8, 6],[7, 6],[7, 7],[7, 8],[6, 8],[5, 8],[4, 8],[3, 8],
      [3, 7],[3, 6],[3, 5],[3, 4],
    ];
    let headIdx = 0;
    let tick = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const draw = () => {
      const th = themeRef.current;
      ctx.fillStyle = th.bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Dot grid intersections
      ctx.fillStyle = th.dot;
      for (let x = 0; x < cols; x++) {
        for (let y = 0; y < rows; y++) {
          ctx.fillRect(x * cell + 9, y * cell + 9, 2, 2);
        }
      }

      // Bonus golden star mote
      const bx = 13 * cell + 10;
      const by = 5 * cell + 10;
      ctx.fillStyle = th.bonus;
      ctx.beginPath();
      ctx.arc(bx, by, 5 + Math.sin(tick * 0.12) * 1.4, 0, Math.PI * 2);
      ctx.fill();

      // Coral berry food ahead on path
      const fIdx = (headIdx + 5) % loop.length;
      const [fx, fy] = loop[fIdx];
      ctx.fillStyle = th.food;
      ctx.beginPath();
      ctx.arc(fx * cell + 10, fy * cell + 10, 6.5, 0, Math.PI * 2);
      ctx.fill();

      // Segmented snake
      const length = 9;
      for (let i = length - 1; i >= 0; i--) {
        const [sx, sy] = loop[(headIdx - i + loop.length) % loop.length];
        const isHead = i === 0;
        ctx.fillStyle = isHead ? th.head : th.body;
        ctx.globalAlpha = isHead ? 1 : 0.45 + (1 - i / length) * 0.52;
        const pad = isHead ? 2 : 3;
        ctx.beginPath();
        ctx.roundRect(sx * cell + pad, sy * cell + pad, cell - pad * 2, cell - pad * 2, isHead ? 6 : 4);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      tick += 1;
    };

    drawRef.current = draw;
    draw();
    const interval = reduced
      ? undefined
      : window.setInterval(() => {
          headIdx = (headIdx + 1) % loop.length;
          draw();
        }, 160);

    return () => {
      drawRef.current = null;
      if (interval) window.clearInterval(interval);
    };
  }, []);

  // Re-render immediately whenever the user switches theme swatch
  useEffect(() => {
    drawRef.current?.();
  }, [themeKey]);

  return (
    <div className="border-2 border-[#171512] bg-[#171512] p-2 shadow-brutal">
      <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-2">
        <span className="font-mono-meta text-[10px] text-[#F7F6F2] flex items-center gap-1.5">
          <FaIcon name="gamepad" size={11} className="text-[#F6CB43]" />
          LIVE THEME PREVIEW
        </span>
        <div className="flex items-center gap-1.5">
          {(Object.keys(SNAKE_THEMES) as SnakeThemeKey[]).map((key) => {
            const active = key === themeKey;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setThemeKey(key)}
                className={`px-2 py-0.5 border text-[10px] font-mono-meta cursor-pointer transition-all ${
                  active
                    ? 'border-[#F7F6F2] bg-[#F7F6F2] text-[#171512] font-bold'
                    : 'border-[#F7F6F2]/30 text-[#F7F6F2] hover:border-[#F7F6F2]'
                }`}
              >
                <span
                  className="inline-block w-2 h-2 rounded-full mr-1"
                  style={{ backgroundColor: SNAKE_THEMES[key].swatch }}
                />
                {SNAKE_THEMES[key].name}
              </button>
            );
          })}
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={400}
        height={240}
        className="w-full h-auto block border border-[#F7F6F2]/25"
      />
    </div>
  );
};

/* -----------------------------------------------------------
   4. RPS: NIGHT SHIFT — Playable Mini Card Clash
----------------------------------------------------------- */
type Move = 'ROCK' | 'PAPER' | 'SCISSORS';
const MOVES: { id: Move; color: string; beats: Move; symbol: string }[] = [
  { id: 'ROCK', color: '#F6CB43', beats: 'SCISSORS', symbol: '◆' },
  { id: 'PAPER', color: '#A9DDC6', beats: 'ROCK', symbol: '■' },
  { id: 'SCISSORS', color: '#F04C91', beats: 'PAPER', symbol: '✕' },
];

export const RpsMiniMockup: React.FC = () => {
  const [result, setResult] = useState<string>('PICK A CARD TO CLASH');
  const [score, setScore] = useState({ you: 0, boss: 0 });

  const play = (player: Move) => {
    const boss = MOVES[Math.floor(Math.random() * MOVES.length)].id;
    const pObj = MOVES.find((m) => m.id === player)!;
    if (player === boss) {
      setResult(`TIE! Boss also threw ${boss}`);
    } else if (pObj.beats === boss) {
      setScore((s) => ({ ...s, you: s.you + 1 }));
      setResult(`WIN! ${player} breaks ${boss}`);
    } else {
      setScore((s) => ({ ...s, boss: s.boss + 1 }));
      setResult(`OUCH! Boss ${boss} counters ${player}`);
    }
  };

  return (
    <div className="bg-[#171512] text-[#F7F6F2] p-4 border-2 border-[#171512]">
      <div className="flex items-center justify-between font-mono-meta text-[10px] pb-2 border-b border-[#F7F6F2]/20">
        <span className="text-[#F6CB43]">BOSS: THE COPYCAT</span>
        <span>
          YOU {score.you} : {score.boss} AI
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 my-3">
        {MOVES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              play(m.id);
            }}
            className="border-2 border-[#F7F6F2] p-2.5 text-[#171512] font-display text-sm tracking-wide flex flex-col items-center gap-1 cursor-pointer transition-transform hover:-translate-y-1 active:translate-y-0"
            style={{ backgroundColor: m.color }}
          >
            <span className="text-xl leading-none">{m.symbol}</span>
            <span>{m.id}</span>
          </button>
        ))}
      </div>
      <p className="font-mono-meta text-[10px] text-center text-[#A9DDC6] truncate">
        {result}
      </p>
    </div>
  );
};

/* -----------------------------------------------------------
   5. CREATIVE CODING U2L2 — Live Canvas Inspired by Her Repo
----------------------------------------------------------- */
export const CreativeCodingMockup: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [seed, setSeed] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Off-white canvas paper
    ctx.fillStyle = '#F7F6F2';
    ctx.fillRect(0, 0, w, h);

    // Subtle square grid
    ctx.strokeStyle = 'rgba(23,21,18,0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += 20) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const palette = ['#3157D5', '#F6CB43', '#F04C91', '#A9DDC6'];
    const c1 = palette[seed % palette.length];
    const c2 = palette[(seed + 1) % palette.length];
    const c3 = palette[(seed + 2) % palette.length];

    // Accent geometric fills
    ctx.fillStyle = c1;
    ctx.fillRect(36 + (seed % 3) * 14, 34, 92, 92);

    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.arc(178 - (seed % 2) * 28, 128, 42, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = c3;
    ctx.fillRect(128, 48 + (seed % 3) * 10, 68, 22);

    // Her actual U2L2.html core composition: square + concentric circle!
    ctx.strokeStyle = '#171512';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.rect(50, 26, 140, 140);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(120, 96, 46, 0, Math.PI * 2);
    ctx.stroke();

    // Extra playful hairline
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(30, 166);
    ctx.lineTo(210, 26);
    ctx.stroke();
  }, [seed]);

  return (
    <div className="border-2 border-[#171512] bg-white">
      <canvas ref={canvasRef} width={240} height={192} className="w-full h-auto block" />
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setSeed((s) => s + 1);
        }}
        className="w-full py-1.5 border-t-2 border-[#171512] bg-[#F6CB43] hover:bg-[#171512] hover:text-[#F6CB43] font-mono-meta text-[10px] font-bold transition-colors cursor-pointer"
      >
        REMIX GEOMETRY ({seed + 1})
      </button>
    </div>
  );
};
