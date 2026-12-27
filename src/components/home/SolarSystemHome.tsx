"use client";

import Image from "next/image";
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
    <svg
      width="112"
      height="74"
      viewBox="0 0 150 100"
      fill="none"
      aria-hidden="true"
      className="drop-shadow-[0_6px_16px_rgba(62,207,255,0.42)]"
    >
      <defs>
        <linearGradient id="hosky-coat" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="55%" stopColor="#0b1220" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id="hosky-light" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#d5deea" />
        </linearGradient>
      </defs>

      <g data-hosky="tail" style={{ transformOrigin: "42px 46px", transformBox: "view-box" }}>
        <path
          d="M44 48 C22 46, 12 24, 26 16 C38 8, 50 20, 40 32"
          stroke="url(#hosky-coat)"
          strokeWidth="13"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M42 46 C26 44, 18 28, 28 20"
          stroke="url(#hosky-light)"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      <g data-hosky="hind-far" style={{ transformOrigin: "56px 52px", transformBox: "view-box" }}>
        <path d="M56 50 C52 64, 48 74, 46 84" stroke="#475569" strokeWidth="9" strokeLinecap="round" fill="none" />
        <ellipse cx="45" cy="86" rx="6" ry="3.2" fill="#cbd5e1" />
      </g>
      <g data-hosky="hind-near" style={{ transformOrigin: "64px 54px", transformBox: "view-box" }}>
        <path d="M64 52 C60 66, 56 76, 54 86" stroke="url(#hosky-light)" strokeWidth="10" strokeLinecap="round" fill="none" />
        <ellipse cx="53" cy="88" rx="6.4" ry="3.4" fill="#ffffff" />
      </g>

      <g data-hosky="body" style={{ transformOrigin: "76px 46px", transformBox: "view-box" }}>
        <ellipse cx="74" cy="46" rx="34" ry="17" transform="rotate(-4 74 46)" fill="url(#hosky-coat)" />
        <path d="M46 52 C62 66, 90 62, 104 48 C92 58, 66 66, 46 52 Z" fill="url(#hosky-light)" />
        <ellipse cx="98" cy="44" rx="14" ry="12" transform="rotate(-10 98 44)" fill="url(#hosky-light)" />
        <path d="M58 56 Q76 62 96 52" stroke="#f5c542" strokeWidth="1.7" strokeOpacity="0.7" strokeLinecap="round" />
      </g>

      <g data-hosky="front-far" style={{ transformOrigin: "96px 52px", transformBox: "view-box" }}>
        <path d="M96 50 C102 64, 106 74, 110 84" stroke="#64748b" strokeWidth="8.5" strokeLinecap="round" fill="none" />
        <ellipse cx="112" cy="86" rx="5.8" ry="3" fill="#e2e8f0" />
      </g>
      <g data-hosky="front-near" style={{ transformOrigin: "102px 54px", transformBox: "view-box" }}>
        <path d="M102 52 C108 66, 112 76, 116 86" stroke="url(#hosky-light)" strokeWidth="9.2" strokeLinecap="round" fill="none" />
        <ellipse cx="118" cy="88" rx="6.2" ry="3.2" fill="#ffffff" />
      </g>

      <g data-hosky="head" style={{ transformOrigin: "110px 38px", transformBox: "view-box" }}>
        <ellipse cx="114" cy="32" rx="16" ry="13.5" fill="url(#hosky-coat)" />
        <path d="M107 32 C110 23, 122 23, 128 32 C128 42, 117 46, 107 40 Z" fill="url(#hosky-light)" />
        <ellipse cx="130" cy="36" rx="10" ry="6" fill="url(#hosky-light)" />
        <ellipse cx="138" cy="35" rx="2.6" ry="2.1" fill="#0f172a" />
        <path d="M129 39 Q134 42.5 138 38.5" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" />
        <g data-hosky="ears" style={{ transformOrigin: "114px 22px", transformBox: "view-box" }}>
          <path d="M103 24 L97 4 L114 20 Z" fill="url(#hosky-coat)" />
          <path d="M104 22 L100 10 L111 20 Z" fill="#f8fafc" fillOpacity="0.92" />
          <path d="M116 21 L123 2 L129 23 Z" fill="url(#hosky-coat)" />
          <path d="M118 20 L123 8 L126 21 Z" fill="#f8fafc" fillOpacity="0.92" />
        </g>
        <circle cx="116" cy="30" r="2.8" fill="#3ecfff" />
        <circle cx="116.6" cy="29.3" r="1.05" fill="#ffffff" />
        <circle cx="124.5" cy="30.5" r="2.6" fill="#3ecfff" />
        <circle cx="125" cy="29.8" r="1" fill="#ffffff" />
      </g>
    </svg>
  );
}

export function SolarSystemHome() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const planetRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const hoskyRef = useRef<HTMLDivElement | null>(null);

  const [hoveredId, setHoveredId] = useState<PlanetId | null>(null);
  const [stageSize, setStageSize] = useState({ width: 1080, height: 610 });

  const hoveredRef = useRef<PlanetId | null>(null);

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
    const cy = height * (0.5);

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
    let jumpClock = 0;
    let hopIndex = 0;
    let hopMode: "ground" | "flight" = "ground";
    let hopPhaseTime = 0;
    let flightDuration = 1.2;
    let lockedFacing = 1;
    let glowIdx = -1;
    let glowLife = 0;
    const limb = (name: string) =>
      hoskyRef.current?.querySelector('[data-hosky="' + name + '"]') as SVGGElement | null;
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
        prefersReduced
          ? 0
          : hoveredRef.current
            ? 0.08
            : 1;
      speedFactor += (targetSpeed - speedFactor) * Math.min(1, rawDt * 6);

      orbitTime += rawDt * speedFactor;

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

      const planetTop = (idx: number) => {
        const pos = positions[idx];
        const size = isMobile ? PLANETS[idx].sizeMobile : PLANETS[idx].sizeDesktop;
        // The link is centered on planet + label, so the planet disc sits above that center.
        const labelLift = isMobile ? 12 : 15;
        return { x: pos.x, y: pos.y - labelLift - size * 0.42 };
      };

      const burst = (x: number, y: number) => {
        if (prefersReduced) return;
        const n = 6;
        for (let i = 0; i < n; i++) {
          const ang = -Math.PI + (i / (n - 1)) * Math.PI + (Math.random() - 0.5) * 0.3;
          const spd = 28 + Math.random() * 36;
          sparkles.push({
            x,
            y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 10,
            life: 0,
            maxLife: 0.45 + Math.random() * 0.25,
            size: 1.4 + Math.random() * 1.8,
            color: i % 2 === 0 ? "#3ecfff" : "#f5c542",
          });
        }
      };

      const setLimb = (name: string, deg: number) => {
        const node = limb(name);
        if (node) node.style.transform = "rotate(" + deg.toFixed(1) + "deg)";
      };

      const GROUND = 0.4;
      hopPhaseTime += prefersReduced ? 0 : rawDt * Math.max(0.35, speedFactor);
      jumpClock += rawDt;

      if (hopMode === "ground" && hopPhaseTime >= GROUND && !prefersReduced) {
        const fromTop = planetTop(hopIndex);
        const nextIdx = (hopIndex + 1) % PLANETS.length;
        const toTop = planetTop(nextIdx);
        const dist = Math.hypot(toTop.x - fromTop.x, toTop.y - fromTop.y);
        flightDuration = Math.min(1.35, Math.max(1.05, 0.85 + dist / 900));
        lockedFacing = toTop.x >= fromTop.x ? 1 : -1;
        burst(fromTop.x, fromTop.y);
        hopMode = "flight";
        hopPhaseTime = 0;
      }

      let hx = 0;
      let hy = 0;
      let pitch = 0;
      let squashX = 1;
      let squashY = 1;
      let hind = 6;
      let front = -4;
      let head = 0;
      let ears = 0;
      let tail = Math.sin(jumpClock * 9) * 10;
      let bodyRot = 0;
      const feetDrop = isMobile ? 26 : 34;

      if (hopMode === "ground" || prefersReduced) {
        const stand = planetTop(hopIndex);
        const next = planetTop((hopIndex + 1) % PLANETS.length);
        lockedFacing = next.x >= stand.x ? 1 : -1;
        const g = Math.min(1, hopPhaseTime / GROUND);
        hx = stand.x;
        hy = stand.y - feetDrop;
        // landing squash then recover, then crouch before launch
        if (g < 0.28) {
          const s = g / 0.28;
          squashY = 0.82 + 0.18 * s;
          squashX = 1.12 - 0.12 * s;
        } else if (g > 0.62) {
          const c = (g - 0.62) / 0.38;
          squashY = 1 - 0.14 * c;
          squashX = 1 + 0.08 * c;
          hind = 6 + 26 * c;
          front = -4 + 16 * c;
          bodyRot = 6 * c;
          head = -10 * c;
        }
        pitch = 0;
        tail = Math.sin(jumpClock * 10) * 14;
      } else {
        const u = Math.min(1, hopPhaseTime / flightDuration);
        const nextIdx = (hopIndex + 1) % PLANETS.length;
        const target = planetTop(nextIdx);
        const start = planetTop(hopIndex);
        // launch point stays where we left; target is live
        const x = start.x + (target.x - start.x) * u;
        const dist = Math.hypot(target.x - start.x, target.y - start.y);
        const arc = Math.min(isMobile ? 92 : 140, Math.max(isMobile ? 48 : 72, dist * 0.28));
        // parabola: 4u(1-u) peaks at apex, slower vertical speed near top
        const y = start.y + (target.y - start.y) * u - 4 * arc * u * (1 - u);
        hx = x;
        hy = y - feetDrop;

        const dydu = target.y - start.y - 4 * arc * (1 - 2 * u);
        const dxdu = target.x - start.x;
        let tangent = (Math.atan2(dydu, Math.abs(dxdu) < 1 ? 1 : Math.abs(dxdu)) * 180) / Math.PI;
        tangent = Math.max(-34, Math.min(30, tangent));
        pitch = tangent;

        if (u < 0.38) {
          const a = u / 0.38;
          hind = 28 - 70 * a;
          front = 12 - 46 * a;
          ears = 14 * a;
          bodyRot = -8 * a;
          head = -4;
          tail = 16 + 8 * a;
        } else if (u < 0.68) {
          hind = -46;
          front = -38;
          ears = 12;
          bodyRot = -6;
          head = 0;
          tail = 22;
        } else {
          const d = (u - 0.68) / 0.32;
          hind = -46 + 62 * d;
          front = -38 + 58 * d;
          ears = 12 - 16 * d;
          bodyRot = -6 + 8 * d;
          head = 6 * d;
          tail = 22 - 8 * d;
        }

        if (u >= 1) {
          hopIndex = nextIdx;
          hopMode = "ground";
          hopPhaseTime = 0;
          glowIdx = hopIndex;
          glowLife = 0.45;
          const land = planetTop(hopIndex);
          burst(land.x, land.y);
          squashY = 0.82;
          squashX = 1.12;
        }
      }

      if (glowLife > 0) {
        glowLife -= rawDt;
        const art = planetRefs.current[glowIdx]?.firstElementChild as HTMLElement | null;
        if (art) {
          const pulse = Math.max(0, glowLife / 0.45);
          art.style.filter =
            "drop-shadow(0 0 " + (12 + 22 * pulse).toFixed(1) + "px " + PLANETS[glowIdx].glow + ")";
        }
      }

      setLimb("hind-far", hind - 4);
      setLimb("hind-near", hind);
      setLimb("front-far", front + 3);
      setLimb("front-near", front);
      setLimb("head", head);
      setLimb("ears", ears);
      setLimb("tail", tail);
      setLimb("body", bodyRot);

      // Keep the full mobile sprite, including rotation and landing squash, inside the stage.
      const pitchRad = (Math.abs(pitch) * Math.PI) / 180;
      const mobileHalfWidth =
        56 * 0.7 * squashX * Math.cos(pitchRad) +
        37 * 0.7 * squashY * Math.sin(pitchRad);
      const marginX = isMobile
        ? Math.min(width / 2, Math.max(42, mobileHalfWidth + 8))
        : 62;
      const marginY = isMobile ? 36 : 48;
      hx = Math.min(width - marginX, Math.max(marginX, hx));
      hy = Math.min(height - marginY, Math.max(marginY, hy));

      if (hoskyRef.current) {
        const hoskyScale = isMobile ? 0.7 : 0.96;
        hoskyRef.current.style.transform =
          "translate3d(" +
          hx.toFixed(1) +
          "px, " +
          hy.toFixed(1) +
          "px, 0) translate(-50%, -50%) scale(" +
          hoskyScale +
          ") scaleX(" +
          lockedFacing +
          ") rotate(" +
          (pitch * lockedFacing).toFixed(1) +
          "deg) scale(" +
          squashX.toFixed(3) +
          ", " +
          squashY.toFixed(3) +
          ")";
      }

      // faint trail only while airborne
      if (!prefersReduced && hopMode === "flight" && Math.random() < 0.55) {
        sparkles.push({
          x: hx - lockedFacing * (isMobile ? 14 : 22),
          y: hy + 8,
          vx: -lockedFacing * (10 + Math.random() * 12),
          vy: 4 + Math.random() * 10,
          life: 0,
          maxLife: 0.55 + Math.random() * 0.3,
          size: 1.2 + Math.random() * 1.6,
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

  return (
    <section
      aria-label="Quantumwoof Solar System"
      ref={stageRef}
      className="relative isolate h-dvh w-full overflow-hidden bg-[#020617]"
    >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 42% at 18% 22%, rgba(62, 207, 255, 0.14), transparent 65%), radial-gradient(ellipse 50% 38% at 84% 78%, rgba(184, 160, 248, 0.15), transparent 65%), radial-gradient(ellipse 40% 34% at 50% 52%, rgba(245, 197, 66, 0.14), transparent 62%)",
          }}
        />


        {/* Minimal Hosky brand badge — logo + wordmark only, no nav */}
        <div
          className="pointer-events-none absolute left-3 top-3 z-30 flex items-center gap-2 rounded-full border border-white/15 bg-[#050c1e]/80 py-1 pl-1 pr-3.5 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md sm:left-5 sm:top-5 sm:gap-2.5 sm:py-1.5 sm:pl-1.5 sm:pr-4"
          aria-label="Quantumwoof"
        >
          <span className="relative block h-8 w-8 overflow-hidden rounded-full ring-1 ring-white/25 sm:h-10 sm:w-10">
            <Image
              src="/hosky-mark.png"
              alt="Hosky logo"
              width={80}
              height={119}
              className="absolute left-1/2 top-[46%] h-[118%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 object-cover"
              priority
            />
          </span>
          <span className="text-sm font-semibold tracking-wide text-white sm:text-base">
            Quantumwoof
          </span>
        </div>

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
                cy={stageSize.height * (0.5)}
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

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
          style={{ top: "50%" }}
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

    </section>
  );
}
