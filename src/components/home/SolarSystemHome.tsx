"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type PlanetId =
  | "game"
  | "school"
  | "whitepaper"
  | "notes"
  | "contacts"
  | "garden";

interface PlanetDef {
  id: PlanetId;
  label: string;
  subtitle: string;
  href: string;
  rxDesktop: number;
  ryDesktop: number;
  rxMobile: number;
  ryMobile: number;
  startAngle: number;
  speed: number;
  sizeDesktop: number;
  sizeMobile: number;
  accent: string;
  glow: string;
}

const PLANETS: PlanetDef[] = [
  {
    id: "game",
    label: "Hosky Game",
    subtitle: "Play Hosky Star Form",
    href: "/play/star-form",
    rxDesktop: 0.25,
    ryDesktop: 0.23,
    rxMobile: 0.34,
    ryMobile: 0.21,
    startAngle: -2.25,
    speed: 0.145,
    sizeDesktop: 64,
    sizeMobile: 48,
    accent: "#3ecfff",
    glow: "rgba(62, 207, 255, 0.65)",
  },
  {
    id: "school",
    label: "School",
    subtitle: "Open-campus constellation",
    href: "/school",
    rxDesktop: 0.37,
    ryDesktop: 0.31,
    rxMobile: 0.41,
    ryMobile: 0.28,
    startAngle: 2.95,
    speed: 0.125,
    sizeDesktop: 68,
    sizeMobile: 50,
    accent: "#f5c542",
    glow: "rgba(245, 197, 66, 0.58)",
  },
  {
    id: "whitepaper",
    label: "White Paper",
    subtitle: "How Quantumwoof works",
    href: "/whitepaper",
    rxDesktop: 0.31,
    ryDesktop: 0.36,
    rxMobile: 0.35,
    ryMobile: 0.32,
    startAngle: 2.05,
    speed: 0.115,
    sizeDesktop: 60,
    sizeMobile: 44,
    accent: "#d4c4fd",
    glow: "rgba(212, 196, 253, 0.58)",
  },
  {
    id: "contacts",
    label: "Contacts",
    subtitle: "Email, X & GitHub",
    href: "/contact",
    rxDesktop: 0.27,
    ryDesktop: 0.35,
    rxMobile: 0.34,
    ryMobile: 0.31,
    startAngle: 1.05,
    speed: 0.12,
    sizeDesktop: 58,
    sizeMobile: 44,
    accent: "#fb923c",
    glow: "rgba(251, 146, 60, 0.6)",
  },
  {
    id: "garden",
    label: "Garden",
    subtitle: "Porch, sky & observatory",
    href: "/garden",
    rxDesktop: 0.38,
    ryDesktop: 0.29,
    rxMobile: 0.41,
    ryMobile: 0.27,
    startAngle: 0.12,
    speed: 0.13,
    sizeDesktop: 64,
    sizeMobile: 48,
    accent: "#2dd4bf",
    glow: "rgba(45, 212, 191, 0.6)",
  },
  {
    id: "notes",
    label: "Notes",
    subtitle: "Field notes from Hosky",
    href: "/notes",
    rxDesktop: 0.33,
    ryDesktop: 0.25,
    rxMobile: 0.36,
    ryMobile: 0.21,
    startAngle: -0.78,
    speed: 0.135,
    sizeDesktop: 62,
    sizeMobile: 46,
    accent: "#a5b4fc",
    glow: "rgba(165, 180, 252, 0.65)",
  },
];

interface Sparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface BgStar {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  color: string;
}

function PlanetArtwork({ id, size }: { id: PlanetId; size: number }) {
  switch (id) {
    case "game":
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true" className="overflow-visible">
          <defs>
            <radialGradient id="p-game-bg" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#93eaff" />
              <stop offset="35%" stopColor="#2563eb" />
              <stop offset="75%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#081433" />
            </radialGradient>
            <radialGradient id="p-game-rim" cx="50%" cy="50%" r="50%">
              <stop offset="75%" stopColor="transparent" />
              <stop offset="100%" stopColor="#3ecfff" stopOpacity="0.85" />
            </radialGradient>
          </defs>
          <circle cx="40" cy="40" r="34" fill="url(#p-game-bg)" />
          <path d="M16 32 C28 22, 48 44, 64 28" stroke="#7dd3fc" strokeWidth="2.2" strokeOpacity="0.65" strokeLinecap="round" />
          <path d="M14 48 C30 58, 52 38, 66 50" stroke="#3ecfff" strokeWidth="1.8" strokeOpacity="0.55" strokeLinecap="round" />
          <circle cx="29" cy="27" r="2.6" fill="#ffffff" fillOpacity="0.9" />
          <circle cx="52" cy="44" r="2" fill="#93eaff" fillOpacity="0.85" />
          <circle cx="38" cy="54" r="1.6" fill="#ffffff" fillOpacity="0.7" />
          <circle cx="40" cy="40" r="34" fill="url(#p-game-rim)" />
        </svg>
      );
    case "school":
      return (
        <svg width={size} height={size} viewBox="0 0 100 80" fill="none" aria-hidden="true" className="overflow-visible">
          <defs>
            <radialGradient id="p-school-bg" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="38%" stopColor="#c084fc" />
              <stop offset="75%" stopColor="#4c1d95" />
              <stop offset="100%" stopColor="#1e1136" />
            </radialGradient>
            <linearGradient id="p-school-ring" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f5c542" stopOpacity="0.15" />
              <stop offset="30%" stopColor="#fde68a" stopOpacity="0.9" />
              <stop offset="70%" stopColor="#d4c4fd" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#f5c542" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <path d="M8 46 A44 13 -12 0 1 92 34" stroke="url(#p-school-ring)" strokeWidth="4.5" strokeOpacity="0.45" />
          <circle cx="50" cy="40" r="28" fill="url(#p-school-bg)" />
          <path d="M25 32 Q50 26 75 33" stroke="#fde68a" strokeWidth="2.4" strokeOpacity="0.55" />
          <path d="M23 43 Q50 49 77 41" stroke="#e9d5ff" strokeWidth="2.2" strokeOpacity="0.45" />
          <path d="M8 46 A44 13 -12 0 0 92 34" stroke="url(#p-school-ring)" strokeWidth="5" />
          <path d="M13 45 A39 10 -12 0 0 87 35" stroke="#fef3c7" strokeWidth="1.2" strokeOpacity="0.7" />
        </svg>
      );
    case "whitepaper":
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true" className="overflow-visible">
          <defs>
            <radialGradient id="p-wp-bg" cx="32%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="35%" stopColor="#c4b5fd" />
              <stop offset="72%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </radialGradient>
          </defs>
          <circle cx="40" cy="40" r="33" fill="url(#p-wp-bg)" />
          <path d="M14 34 Q40 24 66 36" stroke="#ffffff" strokeWidth="2.5" strokeOpacity="0.4" strokeLinecap="round" />
          <path d="M16 48 Q42 40 65 50" stroke="#e0e7ff" strokeWidth="2" strokeOpacity="0.35" strokeLinecap="round" />
          <circle cx="40" cy="40" r="33" stroke="#e9d5ff" strokeWidth="1.4" strokeOpacity="0.5" />
        </svg>
      );
    case "notes":
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true" className="overflow-visible">
          <defs>
            <radialGradient id="p-notes-bg" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#e0e7ff" />
              <stop offset="45%" stopColor="#818cf8" />
              <stop offset="85%" stopColor="#312e81" />
              <stop offset="100%" stopColor="#0f172a" />
            </radialGradient>
          </defs>
          <polygon points="40,7 66,22 72,50 52,72 22,68 9,42 18,17" fill="url(#p-notes-bg)" stroke="#c7d2fe" strokeWidth="1.5" strokeOpacity="0.75" />
          <path d="M40 7 L44 38 L66 22 M44 38 L72 50 M44 38 L52 72 M44 38 L22 68 M44 38 L9 42 M44 38 L18 17" stroke="#e0e7ff" strokeWidth="1.15" strokeOpacity="0.65" />
          <path d="M18 17 L40 7 L66 22 M9 42 L22 68 L52 72" stroke="#7dd3fc" strokeWidth="1" strokeOpacity="0.45" />
          <circle cx="44" cy="38" r="2.6" fill="#ffffff" />
          <circle cx="29" cy="28" r="1.8" fill="#7dd3fc" />
          <circle cx="57" cy="45" r="1.8" fill="#d4c4fd" />
        </svg>
      );
    case "contacts":
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true" className="overflow-visible">
          <defs>
            <radialGradient id="p-contact-bg" cx="34%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="38%" stopColor="#fb923c" />
              <stop offset="76%" stopColor="#9a3412" />
              <stop offset="100%" stopColor="#431407" />
            </radialGradient>
          </defs>
          <circle cx="40" cy="40" r="33" fill="url(#p-contact-bg)" />
          <path d="M12 36 Q38 28 68 38" stroke="#fed7aa" strokeWidth="2.6" strokeOpacity="0.45" strokeLinecap="round" />
          <path d="M16 50 Q42 56 64 46" stroke="#fdba74" strokeWidth="2" strokeOpacity="0.38" strokeLinecap="round" />
          <circle cx="28" cy="44" r="4.5" fill="#7c2d12" fillOpacity="0.35" />
          <circle cx="50" cy="31" r="3" fill="#fef3c7" fillOpacity="0.35" />
        </svg>
      );
    case "garden":
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true" className="overflow-visible">
          <defs>
            <radialGradient id="p-garden-bg" cx="32%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#99f6e4" />
              <stop offset="38%" stopColor="#0d9488" />
              <stop offset="76%" stopColor="#134e4a" />
              <stop offset="100%" stopColor="#042f2e" />
            </radialGradient>
          </defs>
          <circle cx="40" cy="40" r="33" fill="url(#p-garden-bg)" />
          <path d="M15 35 C28 24, 48 45, 65 30" stroke="#5eead4" strokeWidth="2.2" strokeOpacity="0.55" strokeLinecap="round" />
          <path d="M18 52 C34 44, 48 58, 62 48" stroke="#99f6e4" strokeWidth="1.8" strokeOpacity="0.45" strokeLinecap="round" />
          <circle cx="30" cy="30" r="2.2" fill="#ffffff" fillOpacity="0.9" />
          <circle cx="52" cy="42" r="2" fill="#99f6e4" fillOpacity="0.85" />
          <circle cx="42" cy="54" r="1.5" fill="#5eead4" fillOpacity="0.85" />
        </svg>
      );
  }
}

function LeapingHoskySvg() {
  return (
    <svg width="86" height="58" viewBox="0 0 120 80" fill="none" aria-hidden="true" className="drop-shadow-[0_6px_16px_rgba(62,207,255,0.45)]">
      <defs>
        <linearGradient id="hosky-coat" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="55%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id="hosky-light" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
      </defs>
      <path d="M27 42 C10 38, 6 20, 18 15 C26 12, 31 20, 25 27" stroke="url(#hosky-coat)" strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M25 40 C12 36, 10 22, 19 18" stroke="url(#hosky-light)" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M34 46 L14 64 L10 66" stroke="#475569" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M40 48 L22 68 L17 69" stroke="url(#hosky-light)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="56" cy="42" rx="26" ry="13" transform="rotate(-8 56 42)" fill="url(#hosky-coat)" />
      <path d="M36 47 C48 56, 68 53, 81 43 C74 49, 55 56, 36 47 Z" fill="url(#hosky-light)" />
      <ellipse cx="75" cy="40" rx="11" ry="9" transform="rotate(-14 75 40)" fill="url(#hosky-light)" />
      <path d="M78 44 L98 54 L104 53" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M75 46 L94 60 L101 60" stroke="url(#hosky-light)" strokeWidth="6.8" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="89" cy="28" rx="13" ry="11" fill="url(#hosky-coat)" />
      <path d="M84 28 C86 22, 95 22, 100 28 C100 35, 92 38, 84 34 Z" fill="url(#hosky-light)" />
      <ellipse cx="102" cy="31" rx="8" ry="5.2" fill="url(#hosky-light)" />
      <circle cx="109" cy="30" r="2.2" fill="#0f172a" />
      <path d="M101 34 Q105 36.5 108 33.5" stroke="#1e293b" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M80 21 L76 7 L88 17 Z" fill="url(#hosky-coat)" />
      <path d="M81 19 L79 11 L85 17 Z" fill="#f1f5f9" fillOpacity="0.85" />
      <path d="M90 18 L95 5 L99 20 Z" fill="url(#hosky-coat)" />
      <path d="M92 17 L95 9 L97 18 Z" fill="#f1f5f9" fillOpacity="0.85" />
      <circle cx="91" cy="27" r="2.3" fill="#3ecfff" />
      <circle cx="91.4" cy="26.5" r="0.9" fill="#ffffff" />
      <circle cx="98" cy="27.2" r="2.1" fill="#3ecfff" />
      <circle cx="98.3" cy="26.7" r="0.8" fill="#ffffff" />
      <path d="M44 51 Q60 55 76 47" stroke="#f5c542" strokeWidth="1.5" strokeOpacity="0.7" strokeLinecap="round" />
    </svg>
  );
}

export function SolarSystemHome() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const planetRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const hoskyRef = useRef<HTMLDivElement | null>(null);

  const [paused, setPaused] = useState(false);
  const [hoveredId, setHoveredId] = useState<PlanetId | null>(null);
  const [stageSize, setStageSize] = useState({ width: 1080, height: 610 });

  const pausedRef = useRef(false);
  const hoveredRef = useRef<PlanetId | null>(null);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    hoveredRef.current = hoveredId;
  }, [hoveredId]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ width: rect.width, height: rect.height });
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { width, height } = stageSize;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isMobile = width < 640;
    const cx = width / 2;
    const cy = height * (isMobile ? 0.47 : 0.52);

    const starColors = ["#ffffff", "#7dd3fc", "#d4c4fd", "#fde68a"];
    const starCount = isMobile ? 95 : 170;
    const bgStars: BgStar[] = Array.from({ length: starCount }, (_, i) => {
      const s1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
      const s2 = Math.sin(i * 93.9898 + 67.345) * 24634.6345;
      const s3 = Math.sin(i * 45.164 + 11.123) * 19283.1234;
      return {
        x: (s1 - Math.floor(s1)) * width,
        y: (s2 - Math.floor(s2)) * height,
        r: 0.6 + (s3 - Math.floor(s3)) * 1.5,
        phase: (i * 0.7) % (Math.PI * 2),
        speed: 0.6 + ((i * 17) % 10) * 0.14,
        color: starColors[i % starColors.length],
      };
    });

    const sparkles: Sparkle[] = [];
    let orbitTime = 0;
    let jumpTime = 0;
    let speedFactor = 1;
    let lastTs = performance.now();
    let rafId = 0;

    const getPlanetPos = (p: PlanetDef, t: number) => {
      const rx = width * (isMobile ? p.rxMobile : p.rxDesktop);
      const ry = height * (isMobile ? p.ryMobile : p.ryDesktop);
      const angle = p.startAngle + t * p.speed;
      return {
        x: cx + Math.cos(angle) * rx,
        y: cy + Math.sin(angle) * ry,
        depth: Math.sin(angle),
      };
    };

    const renderFrame = (now: number) => {
      const rawDt = Math.max(0, Math.min((now - lastTs) / 1000, 0.05));
      lastTs = now;

      const targetSpeed =
        prefersReduced || pausedRef.current
          ? 0
          : hoveredRef.current
            ? 0.08
            : 1;
      speedFactor += (targetSpeed - speedFactor) * Math.min(1, rawDt * 6);

      orbitTime += rawDt * speedFactor;
      jumpTime +=
        rawDt *
        (prefersReduced || pausedRef.current ? 0 : Math.max(0.25, speedFactor));

      ctx.clearRect(0, 0, width, height);

      const sec = now / 1000;
      for (const s of bgStars) {
        const alpha = prefersReduced
          ? 0.65
          : 0.3 + 0.65 * (0.5 + 0.5 * Math.sin(sec * s.speed + s.phase));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      const positions = PLANETS.map((p, idx) => {
        const pos = getPlanetPos(p, orbitTime);
        const node = planetRefs.current[idx];
        if (node) {
          const depthScale = 0.9 + (pos.depth + 1) * 0.08;
          const isHovered = hoveredRef.current === p.id;
          const finalScale = isHovered ? depthScale * 1.1 : depthScale;
          node.style.transform =
            "translate3d(" +
            pos.x.toFixed(1) +
            "px, " +
            pos.y.toFixed(1) +
            "px, 0) translate(-50%, -50%) scale(" +
            finalScale.toFixed(3) +
            ")";
          node.style.zIndex = String(
            isHovered ? 40 : Math.round(20 + pos.depth * 10),
          );
        }
        return pos;
      });

      const jumpDuration = 2.6;
      const totalCycle = jumpTime / jumpDuration;
      const fromIdx = ((Math.floor(totalCycle) % PLANETS.length) + PLANETS.length) % PLANETS.length;
      const toIdx = (fromIdx + 1) % PLANETS.length;
      const frac = totalCycle - Math.floor(totalCycle);
      const ease =
        frac < 0.5 ? 2 * frac * frac : 1 - Math.pow(-2 * frac + 2, 2) / 2;

      const from = positions[fromIdx];
      const to = positions[toIdx];
      const arcLift = (isMobile ? 62 : 98) * Math.sin(Math.PI * frac);
      const hx = from.x + (to.x - from.x) * ease;
      const hy = from.y + (to.y - from.y) * ease - arcLift - (isMobile ? 22 : 30);

      const dx = to.x - from.x;
      const facing = dx >= 0 ? 1 : -1;
      const tilt = Math.cos(Math.PI * frac) * (isMobile ? -14 : -18) * facing;

      if (hoskyRef.current) {
        const hoskyScale = isMobile ? 0.72 : 1;
        hoskyRef.current.style.transform =
          "translate3d(" +
          hx.toFixed(1) +
          "px, " +
          hy.toFixed(1) +
          "px, 0) translate(-50%, -50%) scale(" +
          hoskyScale +
          ") scaleX(" +
          facing +
          ") rotate(" +
          (tilt * facing).toFixed(1) +
          "deg)";
      }

      if (!prefersReduced && !pausedRef.current && Math.random() < 0.72) {
        sparkles.push({
          x: hx - facing * (isMobile ? 16 : 24) + (Math.random() - 0.5) * 8,
          y: hy + 6 + (Math.random() - 0.5) * 8,
          vx: -facing * (12 + Math.random() * 16),
          vy: 6 + Math.random() * 14,
          life: 0,
          maxLife: 0.7 + Math.random() * 0.45,
          size: 1.3 + Math.random() * 2.1,
          color: Math.random() < 0.55 ? "#3ecfff" : "#f5c542",
        });
      }

      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i];
        sp.life += rawDt;
        if (sp.life >= sp.maxLife) {
          sparkles.splice(i, 1);
          continue;
        }
        sp.x += sp.vx * rawDt;
        sp.y += sp.vy * rawDt;
        const alpha = 1 - sp.life / sp.maxLife;
        ctx.globalAlpha = alpha * 0.85;
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * alpha, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [stageSize]);

  const isMobile = stageSize.width < 640;
  const sunSize = isMobile ? 76 : 124;
  const hoveredPlanet = hoveredId
    ? PLANETS.find((p) => p.id === hoveredId) ?? null
    : null;

  return (
    <section aria-label="Quantumwoof Solar System" className="space-y-4">
      <div
        ref={stageRef}
        className="relative isolate h-[560px] w-full overflow-hidden rounded-3xl border border-white/12 bg-[#020617] shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:h-[620px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 42% at 18% 22%, rgba(62, 207, 255, 0.14), transparent 65%), radial-gradient(ellipse 50% 38% at 84% 78%, rgba(184, 160, 248, 0.15), transparent 65%), radial-gradient(ellipse 40% 34% at 50% 52%, rgba(245, 197, 66, 0.14), transparent 62%)",
          }}
        />

        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        />

        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox={"0 0 " + Math.max(1, stageSize.width) + " " + Math.max(1, stageSize.height)}
          preserveAspectRatio="none"
        >
          {PLANETS.map((p) => {
            const rx = stageSize.width * (isMobile ? p.rxMobile : p.rxDesktop);
            const ry = stageSize.height * (isMobile ? p.ryMobile : p.ryDesktop);
            const isHighlighted = hoveredId === p.id;
            return (
              <ellipse
                key={p.id}
                cx={stageSize.width / 2}
                cy={stageSize.height * (isMobile ? 0.47 : 0.52)}
                rx={rx}
                ry={ry}
                fill="none"
                stroke={isHighlighted ? p.accent : "rgba(251, 191, 36, 0.24)"}
                strokeWidth={isHighlighted ? 1.6 : 1}
                strokeDasharray={isHighlighted ? undefined : "2 4"}
              />
            );
          })}
        </svg>

        <div className="pointer-events-none absolute inset-x-3 top-3.5 z-30 flex items-center justify-between gap-2 sm:inset-x-6 sm:top-5">
          <div className="pointer-events-auto rounded-full border border-white/10 bg-[#050c1e]/75 px-3 py-1 text-[0.68rem] tracking-wide text-slate backdrop-blur-md sm:text-xs">
            Tap any planet to explore ·{" "}
            <span className="text-gold">Hosky&apos;s solar garden</span>
          </div>

          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-pressed={paused}
            className="pointer-events-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-[#050c1e]/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-md transition hover:border-electric/50 hover:text-electric"
          >
            <span
              className={"h-1.5 w-1.5 rounded-full " + (paused ? "bg-gold" : "bg-electric")}
              aria-hidden="true"
            />
            {paused ? "Play orbit" : "Pause orbit"}
          </button>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
          style={{ top: isMobile ? "47%" : "52%" }}
        >
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
            style={{
              width: sunSize * 2.1,
              height: sunSize * 2.1,
              background:
                "radial-gradient(circle, rgba(251,191,36,0.48) 0%, rgba(245,158,11,0.18) 45%, transparent 72%)",
            }}
          />
          <div
            className="solar-rays absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55"
            style={{
              width: sunSize * 1.65,
              height: sunSize * 1.65,
              background:
                "repeating-conic-gradient(from 0deg, rgba(253,224,71,0.34) 0deg 6deg, transparent 6deg 20deg)",
              maskImage: "radial-gradient(circle, black 35%, transparent 72%)",
              WebkitMaskImage: "radial-gradient(circle, black 35%, transparent 72%)",
            }}
          />
          <div
            className="solar-sun-core relative rounded-full"
            style={{
              width: sunSize,
              height: sunSize,
              background:
                "radial-gradient(circle at 36% 32%, #fffbeb 0%, #fde047 26%, #f59e0b 62%, #b45309 100%)",
              boxShadow:
                "0 0 36px rgba(251, 191, 36, 0.85), 0 0 80px rgba(245, 158, 11, 0.45), inset 0 0 18px rgba(255, 255, 255, 0.6)",
            }}
          />
        </div>

        {PLANETS.map((planet, idx) => {
          const isHovered = hoveredId === planet.id;
          const size = isMobile ? planet.sizeMobile : planet.sizeDesktop;
          return (
            <Link
              key={planet.id}
              ref={(el) => {
                planetRefs.current[idx] = el;
              }}
              href={planet.href}
              onMouseEnter={() => setHoveredId(planet.id)}
              onMouseLeave={() =>
                setHoveredId((cur) => (cur === planet.id ? null : cur))
              }
              onFocus={() => setHoveredId(planet.id)}
              onBlur={() =>
                setHoveredId((cur) => (cur === planet.id ? null : cur))
              }
              onTouchStart={() => setHoveredId(planet.id)}
              className="group absolute left-0 top-0 flex flex-col items-center focus:outline-none"
              style={{ willChange: "transform" }}
              aria-label={planet.label + " — " + planet.subtitle}
            >
              <div
                className="relative flex items-center justify-center rounded-full transition-shadow duration-200"
                style={{
                  filter:
                    "drop-shadow(0 0 " + (isHovered ? 22 : 12) + "px " + planet.glow + ")",
                }}
              >
                <PlanetArtwork id={planet.id} size={size} />
              </div>
              <span
                className="mt-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[0.7rem] font-medium tracking-wide text-white shadow-lg backdrop-blur-md transition sm:px-3 sm:py-1 sm:text-xs"
                style={{
                  backgroundColor: "rgba(5, 12, 30, 0.88)",
                  borderColor: isHovered ? planet.accent : "rgba(255, 255, 255, 0.16)",
                  boxShadow: isHovered ? "0 0 16px " + planet.glow : undefined,
                }}
              >
                {planet.label}
              </span>
            </Link>
          );
        })}

        <div
          ref={hoskyRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-30"
          style={{ willChange: "transform" }}
        >
          <LeapingHoskySvg />
        </div>

        <div className="pointer-events-none absolute inset-x-4 bottom-3.5 z-30 flex justify-center">
          <p className="rounded-full border border-white/10 bg-[#050c1e]/80 px-3.5 py-1 text-center text-[0.7rem] text-slate backdrop-blur-md sm:text-xs">
            {hoveredPlanet ? (
              <>
                <span className="font-semibold text-white">{hoveredPlanet.label}</span>
                {" · "}
                {hoveredPlanet.subtitle}
              </>
            ) : (
              "Six worlds in orbit · Hosky leaps between them as they spin"
            )}
          </p>
        </div>
      </div>

      <nav
        aria-label="Planet quick links"
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
      >
        {PLANETS.map((planet) => (
          <Link
            key={planet.id}
            href={planet.href}
            onMouseEnter={() => setHoveredId(planet.id)}
            onMouseLeave={() =>
              setHoveredId((cur) => (cur === planet.id ? null : cur))
            }
            className="group flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#081229]/80 px-3.5 py-2.5 text-left backdrop-blur-md transition hover:border-electric/45 hover:bg-[#0e1c3a]"
          >
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{
                backgroundColor: planet.accent,
                boxShadow: "0 0 10px " + planet.glow,
              }}
              aria-hidden="true"
            />
            <span className="min-w-0">
              <span className="block truncate text-xs font-semibold text-white group-hover:text-electric sm:text-sm">
                {planet.label}
              </span>
              <span className="block truncate text-[0.68rem] text-slate-muted">
                {planet.subtitle}
              </span>
            </span>
          </Link>
        ))}
      </nav>
    </section>
  );
}