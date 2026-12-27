"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { DISTANCE_TEACH, OBSTACLE_TEACH, STAR_FORM_INTRO, STAR_FORM_NOTE, STAR_FORM_TRAVEL, STAR_TEACH } from "@/content/starForm";
import {
  BANK,
  COMBO_STEPS,
  COMBO_WINDOW_SEC,
  DETONATE_MIN_EFF_MASS,
  LB,
  SPECTRAL,
  SPECTRAL_ORDER,
  START_LIVES,
  MAX_LIVES,
  STEP,
  WORLD_H,
  WORLD_W,
  type SpectralId,
} from "@/lib/starform/config";
import { useHydrated } from "@/hooks/useHydrated";
import { formatDistance } from "@/lib/starform/distance";
import { StarForm, chainMultiplier } from "@/lib/starform/engine";
import { SOCIALS, SOCIAL_IDS, cleanHandle, isSocialId, profileUrl, validHandle, type Social, type SocialId } from "@/lib/starform/social";
import { SocialGlyph } from "./SocialGlyph";
import { applyEvents, createFx, draw, fitView, stepFx, type Fx } from "./starFormRender";

type Phase = "intro" | "playing" | "over";
type TopRow = { name: string; distance: number; at: string; social?: Social };
type Summary = ReturnType<StarForm["summary"]>;

type Hud = {
  lives: number;
  /** Light-seconds travelled (game scale). */
  distance: number;
  speed: number;
  type: SpectralId;
  progress: number;
  chain: number; // next chain multiplier shown
  chainLeft: number;
  canDet: boolean;
  /** Saved stars (oldest first) and whether SAVE STAR would work right now. */
  bank: SpectralId[];
  canSave: boolean;
  /** Ready to deploy a saved star (cooldown over). */
  canDeploy: boolean;
};

const BEST_KEY = "qw-starform-best-dist"; // light-seconds; the old points best used a different key
const NAME_KEY = "qw-starform-name";
const SOCIAL_KEY = "qw-starform-social"; // {p,h} remembered on this device only
const HELD_TAP_MS = 220;
/** Tap-to-compress on the cloud: max press time, max finger/mouse travel, and how close to the cloud. */
const TAP_MS = 260;
const TAP_SLOP_PX = 12;
const TAP_NEAR = 60;

const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));
const fmtMul = (n: number) => (n >= 100 ? String(Math.round(n)) : n >= 10 ? n.toFixed(0) : n.toFixed(1));

function randomSeed() {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return a[0];
}

function readBest(): number {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

async function fetchBoard(): Promise<{ available: boolean; top: TopRow[] }> {
  try {
    const res = await fetch("/api/starform/leaderboard", { cache: "no-store" });
    const data = (await res.json()) as { available?: boolean; top?: TopRow[] };
    return { available: Boolean(data.available), top: Array.isArray(data.top) ? data.top : [] };
  } catch {
    return { available: false, top: [] };
  }
}

const EMPTY_HUD: Hud = { lives: START_LIVES, distance: 0, speed: 1, type: "M", progress: 0, chain: 1, chainLeft: 0, canDet: false, bank: [], canSave: false, canDeploy: false };

function Paws({ lives }: { lives: number }) {
  return (
    <span className="flex shrink-0 items-center gap-0.5 sm:gap-1" role="img" aria-label={`${lives} of ${START_LIVES} Hosky paws left`}>
      {Array.from({ length: START_LIVES }, (_, i) => (
        <span key={i} className={`text-[0.95rem] leading-none transition sm:text-xl ${i < lives ? "" : "opacity-20 grayscale"}`} aria-hidden>
          🐾
        </span>
      ))}
    </span>
  );
}

/** One board line: name + tiny app logo, and the @handle on a grey line underneath (both open the profile). */
function BoardRow({ r, i, me }: { r: TopRow; i: number; me: boolean }) {
  // Rebuild + re-check the link here too: only whitelisted handles on fixed https:// bases ever render.
  const url = r.social ? profileUrl(r.social) : null;
  const s = url ? r.social! : null;
  const link = { href: url ?? undefined, target: "_blank", rel: "noopener noreferrer nofollow" } as const;
  return (
    <li className={`flex items-center justify-between gap-3 text-sm ${me ? "text-gold" : "text-slate"}`} data-testid="sf-board-row">
      <span className="flex min-w-0 items-center">
        <span className="mr-2 shrink-0 font-mono text-slate-muted">{i + 1}.</span>
        <span className="min-w-0">
          <span className="flex min-w-0 items-center gap-1.5">
            <span className="truncate">{r.name}</span>
            {s && (
              <a
                {...link}
                aria-label={`${r.name} on ${SOCIALS[s.p].label}: @${s.h}`}
                title={`${SOCIALS[s.p].label} · @${s.h}`}
                className="inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-slate hover:border-gold hover:text-gold"
                data-testid="sf-board-social"
              >
                <SocialGlyph id={s.p} size={11} />
              </a>
            )}
          </span>
          {s && (
            <a {...link} tabIndex={-1} className="block truncate font-mono text-[0.65rem] leading-tight text-slate-muted hover:text-gold" data-testid="sf-board-handle">
              @{s.h}
            </a>
          )}
        </span>
      </span>
      <span className="shrink-0 font-mono text-white">{formatDistance(r.distance).text}</span>
    </li>
  );
}

function TopBoard({ top, available, highlightDistance }: { top: TopRow[]; available: boolean; highlightDistance?: number }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/30 p-3">
      <p className="card-label mb-2 text-gold-dim">All-time top {LB.top} · farthest</p>
      {!available ? (
        <p className="text-xs text-slate-muted">Global board is napping right now. Your best is saved on this device.</p>
      ) : top.length === 0 ? (
        <p className="text-xs text-slate-muted">No runs yet — be the first Hosky pup on the board.</p>
      ) : (
        <ol className="space-y-1.5">
          {top.map((r, i) => (
            <BoardRow key={`${r.name}-${r.at}-${i}`} r={r} i={i} me={highlightDistance !== undefined && highlightDistance === r.distance} />
          ))}
        </ol>
      )}
    </div>
  );
}

type FsDoc = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => Promise<void> | void };
type FsEl = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };
const fsElement = () => {
  const d = document as FsDoc;
  return d.fullscreenElement ?? d.webkitFullscreenElement ?? null;
};

export function HoskyStarForm() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  /** Immersive play: the game covers the whole viewport (CSS overlay, plus real fullscreen where allowed). */
  const [immersive, setImmersive] = useState(false);
  const fsUsedRef = useRef(false);
  const immersiveRef = useRef(false);
  useEffect(() => {
    immersiveRef.current = immersive;
  }, [immersive]);
  const hudRef = useRef<HTMLDivElement>(null);
  const ctrlRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<StarForm | null>(null);
  const fxRef = useRef<Fx | null>(null);
  const sizeRef = useRef({ width: 400, height: 500, dpr: 1, insetTop: 0, insetBottom: 0 });
  /** The sim is held while either the player paused or the "you made an O" choice is open. */
  const pausedRef = useRef(false);
  const userPausedRef = useRef(false);
  const choiceRef = useRef(false);
  /** cloudSerial the O choice was last offered for (once per cloud). */
  const offeredRef = useRef(-1);
  const keysRef = useRef(new Set<string>());
  const compressRef = useRef({ held: false, latched: false, pressAt: 0 });
  const hudKeyRef = useRef("");
  const overAtRef = useRef<number | null>(null);
  const hudAtRef = useRef(0);
  const [runId, setRunId] = useState<string | null>(null);

  const [phase, setPhase] = useState<Phase>("intro");
  const [paused, setPausedState] = useState(false);
  const [oChoice, setOChoice] = useState<{ left: number } | null>(null);
  const setPaused = useCallback((v: boolean) => {
    userPausedRef.current = v;
    pausedRef.current = v || choiceRef.current;
    setPausedState(v);
  }, []);
  const [hud, setHud] = useState<Hud>(EMPTY_HUD);
  const [compressUi, setCompressUi] = useState({ held: false, latched: false });
  const [summary, setSummary] = useState<Summary | null>(null);
  const [best, setBest] = useState(0);
  const [newBest, setNewBest] = useState(false);
  const [top, setTop] = useState<TopRow[]>([]);
  const [boardOk, setBoardOk] = useState(true);
  const [name, setName] = useState("");
  const [socialP, setSocialP] = useState<SocialId | "none">("none");
  const [handle, setHandle] = useState("");
  const [post, setPost] = useState<"idle" | "sending" | "done" | "lost" | "error">("idle");
  const [postMsg, setPostMsg] = useState("");

  // ---- saved best + name, board
  const loadBoard = useCallback(() => {
    fetchBoard().then((b) => {
      setBoardOk(b.available);
      setTop(b.top);
    });
  }, []);

  // Saved best + name: loaded once after hydration (render-phase, no extra commit).
  const hydrated = useHydrated();
  const [loaded, setLoaded] = useState(false);
  if (hydrated && !loaded) {
    setLoaded(true);
    setBest(readBest());
    try {
      setName(localStorage.getItem(NAME_KEY) ?? "");
      const saved = JSON.parse(localStorage.getItem(SOCIAL_KEY) ?? "null") as { p?: unknown; h?: unknown } | null;
      if (saved && isSocialId(saved.p) && typeof saved.h === "string") {
        setSocialP(saved.p);
        setHandle(saved.h.slice(0, SOCIALS[saved.p].max));
      }
    } catch {
      /* ignore */
    }
  }

  useEffect(() => {
    let alive = true;
    fetchBoard().then((b) => {
      if (!alive) return;
      setBoardOk(b.available);
      setTop(b.top);
    });
    return () => {
      alive = false;
    };
  }, []);

  // ---- canvas size
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const fit = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const width = wrap.clientWidth;
      const height = wrap.clientHeight || (width * WORLD_H) / WORLD_W;
      // floating HUD / buttons (full screen) cover these strips; labels and toasts avoid them
      const top = wrap.getBoundingClientRect().top;
      const hud = hudRef.current?.getBoundingClientRect();
      const ctrl = ctrlRef.current?.getBoundingClientRect();
      const insetTop = hud && hud.top <= top + 2 ? Math.max(0, hud.bottom - top) : 0;
      const insetBottom = ctrl && ctrl.bottom >= top + height - 2 ? Math.max(0, top + height - ctrl.top) : 0;
      sizeRef.current = { width, height, dpr, insetTop, insetBottom };
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    if (hudRef.current) ro.observe(hudRef.current);
    if (ctrlRef.current) ro.observe(ctrlRef.current);
    // mobile URL bar / keyboard / rotation: re-fit on viewport changes too
    const vv = window.visualViewport;
    window.addEventListener("resize", fit);
    window.addEventListener("orientationchange", fit);
    vv?.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
      window.removeEventListener("orientationchange", fit);
      vv?.removeEventListener("resize", fit);
    };
  }, []);

  const pushHud = useCallback((g: StarForm) => {
    const type = g.currentType();
    const idx = SPECTRAL_ORDER.indexOf(type);
    const eff = g.rankedEff();
    const cur = type === "M" ? 0 : SPECTRAL[type].minEffMass;
    const next = idx > 0 ? SPECTRAL[SPECTRAL_ORDER[idx - 1]].minEffMass : cur;
    const progress = idx === 0 ? 1 : Math.max(0, Math.min(1, (eff - cur) / (next - cur)));
    const h: Hud = {
      lives: g.lives,
      distance: g.distance,
      speed: Math.round(g.speedNow() * 10) / 10,
      type: eff < DETONATE_MIN_EFF_MASS ? "M" : type,
      progress: Math.round(progress * 20) / 20,
      chain: chainMultiplier(g.nextChainIndex()),
      chainLeft: Math.round(g.chainLeft() * 10) / 10,
      canDet: g.canDetonate(),
      bank: [...g.bank],
      canSave: g.canSave(),
      canDeploy: !g.ended && g.detCooldown <= 0 && g.bank.length > 0,
    };
    const now = performance.now();
    // distance ticks every frame — repaint the HUD about 12×/s, plus instantly on other changes
    const key = JSON.stringify({ ...h, distance: 0, speed: 0 });
    const fast = key !== hudKeyRef.current;
    if (fast || now - hudAtRef.current > 80) {
      hudAtRef.current = now;
      hudKeyRef.current = key;
      setHud(h);
    }
  }, []);

  const finish = useCallback(
    (g: StarForm) => {
      const s = g.summary();
      const prev = readBest();
      const isBest = s.distance > prev;
      if (isBest) {
        try {
          localStorage.setItem(BEST_KEY, String(s.distance));
        } catch {
          /* ignore */
        }
      }
      setBest(Math.max(prev, s.distance));
      setNewBest(isBest && s.detonations.length > 0);
      setSummary(s);
      setPost("idle");
      setPostMsg("");
      setPhase("over"); // results show right here (still full screen) until the player leaves
      loadBoard();
    },
    [loadBoard],
  );

  /** Close the O choice with "detonate" or "save" and let the sim run again. */
  const resolveChoice = useCallback((action: "detonate" | "save") => {
    const g = gameRef.current;
    if (!choiceRef.current) return;
    choiceRef.current = false;
    setOChoice(null);
    pausedRef.current = userPausedRef.current;
    if (!g || g.ended) return;
    if (action === "save" && g.canSave()) g.saveStar();
    else g.detonate();
  }, []);
  const detonate = useCallback(() => {
    const g = gameRef.current;
    if (choiceRef.current) return resolveChoice("detonate");
    if (g && !pausedRef.current) g.detonate();
  }, [resolveChoice]);
  const saveStar = useCallback(() => {
    const g = gameRef.current;
    if (choiceRef.current) return resolveChoice("save");
    if (g && !pausedRef.current) g.saveStar();
  }, [resolveChoice]);
  const deployStar = useCallback((slot: number) => {
    const g = gameRef.current;
    if (g && !pausedRef.current) g.deployStar(slot);
  }, []);
  // The O choice counts down only while the page is visible and not paused, then detonates.
  const choiceOpen = oChoice !== null;
  useEffect(() => {
    if (!choiceOpen) return;
    let left: number = BANK.oChoiceSec;
    const id = window.setInterval(() => {
      if (document.hidden || userPausedRef.current) return;
      left = Math.max(0, left - 0.1);
      if (left <= 0) resolveChoice("detonate");
      else setOChoice({ left });
    }, 100);
    return () => window.clearInterval(id);
  }, [choiceOpen, resolveChoice]);

  const setCompress = useCallback((held: boolean, latched: boolean) => {
    const c = compressRef.current;
    c.held = held;
    c.latched = latched;
    setCompressUi({ held, latched });
  }, []);

  // A new service worker takes over (skipWaiting + clientsClaim): reload onto the fresh game
  // code only before the first run. Once a run has started we never reload by ourselves — that
  // used to wipe the results screen (and the top-5 entry) at game over; the next visit gets the
  // new code anyway.
  const phaseRef = useRef(phase);
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);
  useEffect(() => {
    const sw = typeof navigator !== "undefined" ? navigator.serviceWorker : undefined;
    if (!sw || !sw.controller) return; // first install: nothing stale to replace
    const onChange = () => {
      if (phaseRef.current === "intro") window.location.reload();
    };
    sw.addEventListener("controllerchange", onChange);
    return () => sw.removeEventListener("controllerchange", onChange);
  }, []);

  // ---- immersive full-viewport mode
  const enterImmersive = useCallback(() => {
    setImmersive(true);
    // Real fullscreen where the browser allows it (needs this click/tap); iOS Safari has no
    // element fullscreen, so the fixed full-viewport overlay alone does the job there.
    const el = stageRef.current as FsEl | null;
    if (!el || fsElement()) return;
    try {
      const req = el.requestFullscreen ? () => el.requestFullscreen({ navigationUI: "hide" }) : el.webkitRequestFullscreen?.bind(el);
      const r = req?.();
      if (r && typeof (r as Promise<void>).catch === "function") (r as Promise<void>).catch(() => {});
    } catch {
      /* overlay only */
    }
  }, []);
  const exitImmersive = useCallback(() => {
    setImmersive(false);
    fsUsedRef.current = false;
    const d = document as FsDoc;
    if (!fsElement()) return;
    try {
      const r = d.exitFullscreen ? d.exitFullscreen() : d.webkitExitFullscreen?.();
      if (r && typeof (r as Promise<void>).catch === "function") (r as Promise<void>).catch(() => {});
    } catch {
      /* ignore */
    }
  }, []);
  const leaveFullView = useCallback(() => {
    if (phaseRef.current === "playing") setPaused(true);
    exitImmersive();
  }, [exitImmersive, setPaused]);
  // Esc / the browser's own "exit full screen": leave immersive mode and pause the run.
  useEffect(() => {
    const onFs = () => {
      if (fsElement()) {
        fsUsedRef.current = true;
      } else if (fsUsedRef.current) {
        leaveFullView();
      }
    };
    document.addEventListener("fullscreenchange", onFs);
    document.addEventListener("webkitfullscreenchange", onFs);
    return () => {
      document.removeEventListener("fullscreenchange", onFs);
      document.removeEventListener("webkitfullscreenchange", onFs);
    };
  }, [leaveFullView]);
  // position:fixed is trapped by any ancestor with transform / filter / backdrop-filter /
  // contain / will-change (the page's .bento-card has backdrop-filter + isolation), which made
  // the "full screen" overlay a box inside the card wherever the Fullscreen API isn't granted
  // (in-app browsers, some Android browsers, iOS). Neutralise those ancestors while immersive.
  useLayoutEffect(() => {
    if (!immersive) return;
    const saved: [HTMLElement, string][] = [];
    for (let el = stageRef.current?.parentElement; el && el !== document.documentElement; el = el.parentElement) {
      const cs = getComputedStyle(el) as CSSStyleDeclaration & { webkitBackdropFilter?: string };
      const traps =
        cs.transform !== "none" ||
        cs.filter !== "none" ||
        (cs.backdropFilter && cs.backdropFilter !== "none") ||
        (cs.webkitBackdropFilter && cs.webkitBackdropFilter !== "none") ||
        cs.perspective !== "none" ||
        (cs.contain && cs.contain !== "none") ||
        /transform|filter|perspective/.test(cs.willChange) ||
        cs.isolation === "isolate" ||
        (cs.zIndex !== "auto" && cs.position !== "static");
      if (!traps) continue;
      saved.push([el, el.getAttribute("style") ?? ""]);
      el.style.setProperty("transform", "none", "important");
      el.style.setProperty("filter", "none", "important");
      el.style.setProperty("backdrop-filter", "none", "important");
      el.style.setProperty("-webkit-backdrop-filter", "none", "important");
      el.style.setProperty("perspective", "none", "important");
      el.style.setProperty("contain", "none", "important");
      el.style.setProperty("will-change", "auto", "important");
      el.style.setProperty("isolation", "auto", "important");
      el.style.setProperty("z-index", "auto", "important");
    }
    return () => {
      for (const [el, st] of saved) {
        if (st) el.setAttribute("style", st);
        else el.removeAttribute("style");
      }
    };
  }, [immersive]);

  // Stale-bundle guard: if the live deployment's build differs from this bundle (an old service
  // worker or installed app kept old code), reload once — never mid-run.
  useEffect(() => {
    const mine = process.env.NEXT_PUBLIC_BUILD_ID;
    if (!mine || mine === "dev") return;
    const check = () => {
      if (phaseRef.current !== "intro") return; // only before the first run (never wipe results)
      fetch("/api/version", { cache: "no-store" })
        .then((r) => r.json())
        .then((d: { build?: string }) => {
          if (!d.build || d.build === "dev" || d.build === mine) return;
          const key = "qw-sf-reloaded-for";
          if (sessionStorage.getItem(key) === d.build) return; // one try per build
          sessionStorage.setItem(key, d.build);
          window.location.reload();
        })
        .catch(() => {});
    };
    check();
    const onVis = () => {
      if (document.visibilityState === "visible") check();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // No page scroll, pull-to-refresh or overscroll bounce behind the game while immersive.
  useEffect(() => {
    if (!immersive) return;
    const html = document.documentElement;
    const body = document.body;
    const prev = [html.style.overflow, body.style.overflow, html.style.overscrollBehavior, body.style.overscrollBehavior];
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";
    body.style.overscrollBehavior = "none";
    const restore = () => {
      [html.style.overflow, body.style.overflow, html.style.overscrollBehavior, body.style.overscrollBehavior] = prev;
    };
    // Safety net: never lock scrolling unless the overlay really covers the screen — if some
    // browser still boxes it in, give scrolling back so DETONATE stays reachable.
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => {
        const st = stageRef.current;
        if (!st) return;
        const r = st.getBoundingClientRect();
        const covers = r.top <= 2 && r.left <= 2 && r.width >= window.innerWidth - 4 && r.height >= window.innerHeight - 4;
        if (!covers) {
          restore();
          st.scrollIntoView({ block: "start" });
        }
      });
    });
    return () => {
      cancelAnimationFrame(raf);
      restore();
    };
  }, [immersive]);

  const start = useCallback(() => {
    enterImmersive();
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    // The arena takes the screen's shape (same area everywhere), so full-screen play fills it.
    gameRef.current = new StarForm(randomSeed(), window.innerWidth / Math.max(1, window.innerHeight));
    // Dev/test hook only (never set in production builds).
    if (process.env.NODE_ENV !== "production") (window as unknown as { __sf?: StarForm }).__sf = gameRef.current;
    // Read-only position probe for live verification (`?sfdebug=1`); changes nothing in the game.
    if (new URLSearchParams(window.location.search).has("sfdebug")) {
      const gg = gameRef.current;
      (window as unknown as { __sfDebug?: () => unknown }).__sfDebug = () => ({
        t: gg.t,
        cloud: { x: gg.cloud.x, y: gg.cloud.y, mass: gg.cloud.mass },
        type: gg.currentType(),
        canDet: gg.canDetonate(),
        bank: [...gg.bank],
        remnants: gg.remnants.map((r) => ({ type: r.type, x: r.x, y: r.y, life: r.life })),
        gas: gg.gas.map((q) => ({ x: q.x, y: q.y })),
        obstacles: gg.obstacles.filter((o) => o.warn <= 0).map((o) => ({ x: o.x, y: o.y })),
        kills: gg.kills,
        shots: gg.shots.length,
        view: (() => {
          const c = canvasRef.current;
          if (!c) return null;
          const rect = c.getBoundingClientRect();
          const v = fitView(rect.width, rect.height, gg.W, gg.H);
          return { left: rect.left + v.ox, top: rect.top + v.oy, scale: v.scale, canvasW: rect.width, canvasH: rect.height };
        })(),
        world: { w: gg.W, h: gg.H },
        immersive: !!document.querySelector('[data-sf-immersive="1"]'),
        fullscreen: !!fsElement(),
      });
    }
    fxRef.current = createFx(reduced);
    overAtRef.current = null;
    hudKeyRef.current = "";
    choiceRef.current = false;
    offeredRef.current = -1;
    setOChoice(null);
    setPaused(false);
    setCompress(false, false);
    setHud(EMPTY_HUD);
    setSummary(null);
    setPhase("playing");
    // One-time run id lets the server confirm the run's length when posting to the board.
    setRunId(null);
    fetch("/api/starform/start", { method: "POST" })
      .then((r) => r.json())
      .then((d: { ok?: boolean; runId?: string }) => {
        if (d.ok && typeof d.runId === "string") {
          setRunId(d.runId);
        }
      })
      .catch(() => {});
  }, [setCompress, enterImmersive, setPaused]);

  // ---- game loop
  useEffect(() => {
    if (phase !== "playing") return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let raf = 0;
    let last = performance.now();
    let acc = 0;

    const frame = (now: number) => {
      const g = gameRef.current;
      const fx = fxRef.current;
      if (!g || !fx) return;
      // full screen: keep the arena the exact shape of the screen (rotation, browser bars…)
      const sz = sizeRef.current;
      if (immersiveRef.current && sz.width > 0 && sz.height > 0) g.setAspect(sz.width / sz.height);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;

      if (!pausedRef.current) {
        acc += dt;
        while (acc >= STEP) {
          acc -= STEP;
          // keyboard steering
          const k = keysRef.current;
          const dx = (k.has("ArrowRight") || k.has("d") ? 1 : 0) - (k.has("ArrowLeft") || k.has("a") ? 1 : 0);
          const dy = (k.has("ArrowDown") || k.has("s") ? 1 : 0) - (k.has("ArrowUp") || k.has("w") ? 1 : 0);
          if (dx || dy) {
            const n = Math.hypot(dx, dy);
            g.input.tx = Math.max(0, Math.min(g.W, g.cloud.x + (dx / n) * 240));
            g.input.ty = Math.max(0, Math.min(g.H, g.cloud.y + (dy / n) * 240));
          }
          const cr = compressRef.current;
          g.input.compress = cr.held || cr.latched;
          g.step();
          applyEvents(fx, g.drain());
          stepFx(fx, STEP, g);
          if (g.ended && overAtRef.current === null) overAtRef.current = now;
          if (g.ended) break;
          // Just reached O: hold the sim and offer SAVE or DETONATE (once per cloud).
          if (!choiceRef.current && offeredRef.current !== g.cloudSerial && g.currentType() === "O" && g.canDetonate()) {
            offeredRef.current = g.cloudSerial;
            choiceRef.current = true;
            pausedRef.current = true;
            acc = 0;
            setOChoice({ left: BANK.oChoiceSec });
            break;
          }
        }
      }

      const type = g.currentType();
      const idx = SPECTRAL_ORDER.indexOf(type);
      const cur = type === "M" ? 0 : SPECTRAL[type].minEffMass;
      const nxt = idx > 0 ? SPECTRAL[SPECTRAL_ORDER[idx - 1]].minEffMass : cur;
      const progress = idx === 0 ? 1 : Math.max(0, Math.min(1, (g.rankedEff() - cur) / (nxt - cur)));
      draw(ctx, g, fx, sizeRef.current, type, progress);
      pushHud(g);

      if (g.ended && overAtRef.current !== null) {
        stepFx(fx, dt); // keep sparks flying during the short end beat
        if (now - overAtRef.current > 1100) {
          finish(g);
          return;
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [phase, pushHud, finish]);

  // ---- keyboard + visibility
  useEffect(() => {
    if (phase !== "playing") return;
    const typing = (t: EventTarget | null) =>
      t instanceof HTMLElement && (t.tagName === "INPUT" || t.tagName === "TEXTAREA");
    const down = (e: KeyboardEvent) => {
      if (typing(e.target)) return;
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " ", "Enter"].includes(key)) e.preventDefault();
      if (e.repeat) return;
      if (key === " ") {
        compressRef.current.pressAt = performance.now();
        setCompress(true, compressRef.current.latched);
      } else if (key === "Enter" || key === "e" || key === "Shift") {
        detonate();
      } else if (key === "q") {
        saveStar();
      } else if (key === "1" || key === "2" || key === "3") {
        deployStar(Number(key) - 1);
      } else if (key === "p" || key === "Escape") {
        setPaused(!userPausedRef.current);
      } else {
        keysRef.current.add(key);
      }
    };
    const up = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === " ") {
        const c = compressRef.current;
        const tap = performance.now() - c.pressAt < HELD_TAP_MS;
        setCompress(false, tap ? !c.latched : false);
      } else {
        keysRef.current.delete(key);
        const g = gameRef.current;
        if (g && keysRef.current.size === 0) {
          g.input.tx = g.cloud.x;
          g.input.ty = g.cloud.y;
        }
      }
    };
    const vis = () => {
      if (document.hidden) setPaused(true);
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    document.addEventListener("visibilitychange", vis);
    const keys = keysRef.current;
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      document.removeEventListener("visibilitychange", vis);
      keys.clear();
    };
  }, [phase, detonate, saveStar, deployStar, setCompress, setPaused]);

  // ---- pointer steering on the canvas
  const pointer = useRef<{ id: number | null; x: number; y: number; sx: number; sy: number; at: number; onCloud: boolean }>({
    id: null,
    x: 0,
    y: 0,
    sx: 0,
    sy: 0,
    at: 0,
    onCloud: false,
  });
  /** A quick, still press that started on (or right next to) the cloud = toggle COMPRESS. */
  const isCloudTap = (e: React.PointerEvent) => {
    const p = pointer.current;
    return (
      p.onCloud &&
      performance.now() - p.at < TAP_MS &&
      Math.hypot(e.clientX - p.sx, e.clientY - p.sy) < TAP_SLOP_PX
    );
  };
  const toWorld = (clientX: number, clientY: number) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    const g = gameRef.current;
    const v = fitView(rect.width, rect.height, g?.W, g?.H);
    return {
      x: (clientX - rect.left - v.ox) / v.scale,
      y: (clientY - rect.top - v.oy) / v.scale,
    };
  };
  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const g = gameRef.current;
    if (!g || phase !== "playing") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const w0 = toWorld(e.clientX, e.clientY);
    const onCloud = Math.hypot(w0.x - g.cloud.x, w0.y - g.cloud.y) < g.radius() + TAP_NEAR;
    pointer.current = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, at: performance.now(), onCloud };
    if (e.pointerType === "mouse") {
      const w = toWorld(e.clientX, e.clientY);
      g.input.tx = Math.max(0, Math.min(g.W, w.x));
      g.input.ty = Math.max(0, Math.min(g.H, w.y));
      compressRef.current.pressAt = performance.now();
      setCompress(true, compressRef.current.latched);
    }
  };
  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const g = gameRef.current;
    if (!g || phase !== "playing" || pausedRef.current) return;
    if (e.pointerType === "mouse") {
      const w = toWorld(e.clientX, e.clientY);
      g.input.tx = Math.max(0, Math.min(g.W, w.x));
      g.input.ty = Math.max(0, Math.min(g.H, w.y));
      return;
    }
    if (pointer.current.id !== e.pointerId) return;
    const rect = canvasRef.current!.getBoundingClientRect();
    const k = 1 / fitView(rect.width, rect.height, g.W, g.H).scale;
    g.input.tx = Math.max(0, Math.min(g.W, g.input.tx + (e.clientX - pointer.current.x) * k * 1.15));
    g.input.ty = Math.max(0, Math.min(g.H, g.input.ty + (e.clientY - pointer.current.y) * k * 1.15));
    pointer.current.x = e.clientX;
    pointer.current.y = e.clientY;
  };
  const onPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const tapOnCloud = pointer.current.id === e.pointerId && isCloudTap(e);
    if (pointer.current.id === e.pointerId) pointer.current.id = null;
    const c = compressRef.current;
    if (e.pointerType === "mouse") {
      // hold anywhere = compress while held; a quick click on the cloud toggles it on/off
      const quick = performance.now() - c.pressAt < HELD_TAP_MS;
      setCompress(false, tapOnCloud ? !c.latched : quick ? c.latched : false);
    } else if (tapOnCloud) {
      setCompress(c.held, !c.latched); // touch: tap your cloud to toggle
    }
    const g = gameRef.current;
    if (g && e.pointerType !== "mouse") {
      g.input.tx = Math.min(g.W, Math.max(0, g.input.tx));
    }
  };

  // ---- compress button: hold, or tap to latch
  const onCompressDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    compressRef.current.pressAt = performance.now();
    setCompress(true, compressRef.current.latched);
  };
  const onCompressUp = () => {
    const c = compressRef.current;
    if (!c.held) return;
    const tap = performance.now() - c.pressAt < HELD_TAP_MS;
    setCompress(false, tap ? !c.latched : false);
  };

  // ---- top 5 submit (optional social handle, checked here and again on the server)
  const handleClean = cleanHandle(handle);
  const handleBad = socialP !== "none" && handleClean !== "" && !validHandle(socialP, handleClean);
  const social: Social | null = socialP !== "none" && handleClean && !handleBad ? { p: socialP, h: handleClean } : null;
  const qualifies =
    summary !== null &&
    summary.detonations.length > 0 &&
    boardOk &&
    runId !== null &&
    (top.length < LB.top || summary.distance > (top[top.length - 1]?.distance ?? 0));

  const submitScore = async (e: FormEvent) => {
    e.preventDefault();
    if (!summary || post === "sending" || post === "done") return;
    const clean = name.trim();
    if (!clean || handleBad) return;
    try {
      localStorage.setItem(NAME_KEY, clean);
      if (social) localStorage.setItem(SOCIAL_KEY, JSON.stringify(social));
      else localStorage.removeItem(SOCIAL_KEY);
    } catch {
      /* ignore */
    }
    setPost("sending");
    try {
      const res = await fetch("/api/starform/score", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: clean,
          runId,
          steps: summary.steps,
          detonations: summary.detonations,
          ...(social ? { social } : {}),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; placed?: boolean; top?: TopRow[]; message?: string };
      setRunId(null); // the run id is single use
      if (!res.ok || !data.ok) {
        setPost("error");
        setPostMsg(data.message ?? "Could not post that run.");
        return;
      }
      if (Array.isArray(data.top)) setTop(data.top);
      if (data.placed) {
        setPost("done");
        setPostMsg("You're on the all-time board!");
      } else {
        setPost("lost");
        setPostMsg("Someone just went farther — the board stayed as it was.");
      }
    } catch {
      setPost("error");
      setPostMsg("Could not reach the board — try again.");
    }
  };

  const typeSpec = SPECTRAL[hud.type];
  const compressOn = compressUi.held || compressUi.latched;
  const starsMade = summary ? SPECTRAL_ORDER.reduce((n, k) => n + summary.counts[k], 0) : 0;
  const topType = summary
    ? SPECTRAL_ORDER.find((k) => summary.counts[k] > 0)
    : undefined;

  return (
    <div className="mx-auto w-full select-none" style={{ maxWidth: "min(520px, max(280px, calc((100dvh - 330px) * 0.8)))" }}>
      {/* Short phones: the playfield (and its Start button) can sit below the fold, so offer one up here. */}
      {phase === "intro" && (
        <div className="mb-2 hidden items-center justify-between gap-3 rounded-xl border border-electric/30 bg-electric/[0.06] px-3 py-2 [@media(max-height:760px)]:flex">
          <p className="text-xs text-slate">Plays full screen · best distance <span className="whitespace-nowrap font-mono text-white" data-testid="sf-best-top">{best > 0 ? formatDistance(best).text : "—"}</span></p>
          <button type="button" onClick={start} data-testid="sf-start-top" className="rounded-full bg-electric px-5 py-1.5 text-sm font-semibold text-navy">
            Start
          </button>
        </div>
      )}
      <div
        ref={stageRef}
        data-sf-immersive={immersive ? "1" : "0"}
        className={immersive ? "fixed inset-0 z-[1000] overflow-hidden bg-[#020617]" : ""}
        style={immersive ? { height: "100dvh", width: "100vw", overscrollBehavior: "none" } : undefined}
      >
      {/* HUD (floats over the game in full screen) */}
      <div
        ref={hudRef}
        className={
          immersive
            ? `pointer-events-none absolute inset-x-0 top-0 z-10 ${phase === "over" ? "hidden" : "flex"} items-start justify-between gap-2 bg-gradient-to-b from-[#020617]/80 via-[#020617]/40 to-transparent pb-6 [text-shadow:0_1px_3px_rgba(0,0,0,0.9)]`
            : "mb-2 flex items-center justify-between gap-2"
        }
        style={
          immersive
            ? {
                paddingTop: "max(6px, env(safe-area-inset-top))",
                paddingLeft: "max(12px, env(safe-area-inset-left))",
                paddingRight: "calc(max(12px, env(safe-area-inset-right)) + 44px)",
              }
            : undefined
        }
      >
        <Paws lives={phase === "playing" ? hud.lives : START_LIVES} />
        <div className="min-w-0 text-center">
          <p className="card-label leading-none">Distance</p>
          <p className="whitespace-nowrap font-mono text-lg font-semibold leading-tight text-white sm:text-2xl" data-testid="sf-distance">
            {formatDistance(hud.distance).value}{" "}
            <span className="block text-xs font-medium text-electric-dim min-[400px]:inline">{formatDistance(hud.distance).unit}</span>
          </p>
          <p className="font-mono text-[0.7rem] leading-none text-slate-muted" data-testid="sf-speed">
            speed <span className={hud.speed > 1.5 ? "text-electric" : ""}>×{fmtMul(hud.speed)}</span>
          </p>
        </div>
        <div className="w-20 text-right">
          <p className="card-label leading-none">Chain</p>
          <p className="font-mono text-lg font-semibold leading-tight text-gold">×{hud.chain}</p>
          <div className="mt-0.5 h-1 w-full overflow-hidden rounded bg-white/10">
            <div className="h-full bg-gold transition-[width]" style={{ width: `${hud.chainLeft * 100}%` }} />
          </div>
        </div>
      </div>

      {/* Playfield */}
      {immersive && phase !== "over" && (
        <button
          type="button"
          onClick={leaveFullView}
          data-testid="sf-exit-full"
          aria-label="Leave full screen (pauses the run)"
          title="Leave full screen (pauses)"
          className="absolute z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-lg leading-none text-slate hover:text-white"
          style={{ top: "max(10px, calc(env(safe-area-inset-top) + 4px))", right: "max(10px, calc(env(safe-area-inset-right) + 4px))" }}
        >
          ×
        </button>
      )}
      <div
        ref={wrapRef}
        className={
          immersive
            ? "absolute inset-0 overflow-hidden"
            : "relative w-full overflow-hidden rounded-2xl border border-white/15 bg-navy shadow-[0_0_40px_rgba(62,120,255,0.18)]"
        }
        style={immersive ? undefined : { aspectRatio: `${WORLD_W} / ${WORLD_H}` }}
      >
        <canvas
          ref={canvasRef}
          data-testid="sf-canvas"
          role="img"
          aria-label="Hosky Star Form play area: steer a gas cloud, collect gas, avoid red spiky obstacles"
          className="absolute inset-0 h-full w-full touch-none"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        />

        {phase === "intro" && (
          <div className="absolute inset-0 z-10 flex flex-col overflow-hidden bg-navy/95 backdrop-blur-sm">
            <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4 [&>*]:shrink-0">
              <div>
                <p className="card-label text-lavender">New game</p>
                <h2 className="text-2xl font-semibold text-white">Hosky Star Form</h2>
                <p className="mt-1 text-sm text-slate">
                  Collapse smoky gas clouds into stars and ride the boost as far as you can. Bigger stars launch you faster and leave stronger remnants — but the other stars will not make way.
                </p>
              </div>
              <ul className="space-y-1.5 text-sm text-slate">
                <li>You cruise through the Milky Way and <span className="text-electric">distance</span> is your score. It rolls up from light-seconds to light-years (a <em>game scale</em>, not real physics).</li>
                <li><span className="text-electric">Drag</span> to steer your gas cloud and swallow the smoke wisps. Gas is always safe. <span className="text-electric">Tap your cloud</span> to switch COMPRESS on or off (a ring shows it&rsquo;s on), or <span className="text-electric">hold</span> COMPRESS (or tap to toggle) to pack mass in — a loose cloud slowly leaks it, and a bigger cloud needs more gas to grow.</li>
                <li><span className="text-gold">DETONATE</span> to make a star: it gives a <span className="text-gold">speed boost</span> that fades over a few seconds — bigger stars boost far more — and leaves a remnant that <span className="text-gold">hunts hazards</span> for you. Remnants roam the arena and get stronger up the ladder — K, G, F, A, then B and O: B&rsquo;s neutron star drifts toward crowds, pulls hazards in and cuts them down with its beams; O&rsquo;s black hole pulls hardest, swallows what reaches it and fires jets at distant hazards. A&rsquo;s white dwarf clears a ring first, then hunts. None of them ever touch you or your gas, and each wears a name tag while it lasts. Your star type never drops back once reached &mdash; releasing COMPRESS or taking a hit won&rsquo;t downgrade it.</li>
                <li><span className="text-sky-200">SAVE STAR</span> keeps your current star ({BANK.minType} or bigger) for later instead of detonating it (your cloud starts again from M). Up to {BANK.slots} saved stars wait in the slots above the buttons — tap one to detonate it right there, remnant and all, any time you need a boost or a guard. Saved stars detonate at chain ×1. Reaching <span className="font-mono">O</span> pauses the game and asks: save it or detonate it (it detonates by itself after {BANK.oChoiceSec}s).</li>
                <li>Chain detonations within {COMBO_WINDOW_SEC}s to scale the boost up to ×{COMBO_STEPS[COMBO_STEPS.length - 1]}. Small stars (M, K, G) also grant a short shield.</li>
                <li><span className="text-rose-300">Red-ringed</span> stars, their planets, rogue stars and runaway stars cost a Hosky paw 🐾 (you blink and are safe for a few seconds after). You start with {START_LIVES}; lose them all and the run ends. Detonating a <span className="text-gold">B or O star</span> wins one paw back, up to {MAX_LIVES}.</li>
              </ul>
              <TopBoard top={top} available={boardOk} />
              <p className="hidden text-[0.7rem] text-slate-muted sm:block">Desktop: mouse moves, click-hold compresses · arrows/WASD · Space compress · Enter detonate · Q save star · 1/2 use a saved star · P pause.</p>
            </div>
            <div className="flex shrink-0 items-center justify-between gap-3 border-t border-white/10 bg-navy px-4 py-3">
              <p className="text-xs text-slate-muted">Your best distance: <span className="whitespace-nowrap font-mono text-white" data-testid="sf-best">{best > 0 ? formatDistance(best).text : "none yet"}</span></p>
              <button type="button" onClick={start} data-testid="sf-start" className="rounded-full bg-electric px-6 py-2.5 text-sm font-semibold text-navy transition hover:bg-white">
                Start
              </button>
            </div>
          </div>
        )}

        {phase === "playing" && paused && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-navy/80 backdrop-blur-sm">
            <p className="text-xl font-semibold text-white">Paused</p>
            <button
              type="button"
              data-testid="sf-resume"
              onClick={() => {
                setPaused(false);
                if (!immersive) enterImmersive(); // resuming always goes back to full screen
              }}
              className="rounded-full bg-electric px-6 py-2 text-sm font-semibold text-navy"
            >
              Resume
            </button>
          </div>
        )}

        {phase === "playing" && oChoice && !paused && (
          <div
            className="absolute inset-0 z-30 flex items-center justify-center bg-navy/55 p-4 backdrop-blur-[1px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sf-ochoice-title"
            data-testid="sf-ochoice"
          >
            <div className="max-h-full w-full max-w-[340px] overflow-y-auto rounded-2xl border-2 border-sky-300/60 bg-[#06102a]/95 p-4 text-center [@media(max-height:420px)]:p-3 shadow-[0_0_48px_rgba(157,180,255,0.45)]">
              <p className="card-label text-sky-200">Top of the ladder</p>
              <h3 id="sf-ochoice-title" className="mt-1 text-xl font-bold text-white">
                You made an <span className="font-mono" style={{ color: SPECTRAL.O.color }}>O</span> star!
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate [@media(max-height:420px)]:hidden">
                Nothing grows past O, so choose: detonate now (boost ×{fmt(SPECTRAL.O.boost * hud.chain)} + black hole), or save it and detonate it later when you need it.
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  data-testid="sf-ochoice-save"
                  disabled={hud.bank.length >= BANK.slots}
                  onClick={() => resolveChoice("save")}
                  className="touch-manipulation rounded-xl border-2 border-sky-300/70 bg-sky-300/10 px-2 py-3 text-sm font-bold uppercase tracking-wide text-sky-100 transition active:scale-[0.97] disabled:opacity-40"
                >
                  Save O
                  <span className="mt-0.5 block text-[0.65rem] font-medium normal-case tracking-normal text-slate-muted">
                    {hud.bank.length >= BANK.slots ? "bank full" : `slot ${hud.bank.length + 1} of ${BANK.slots}`}
                  </span>
                </button>
                <button
                  type="button"
                  data-testid="sf-ochoice-detonate"
                  onClick={() => resolveChoice("detonate")}
                  className="touch-manipulation rounded-xl border-2 border-gold bg-gold/25 px-2 py-3 text-sm font-extrabold uppercase tracking-wide text-gold shadow-[0_0_24px_rgba(245,197,66,0.35)] transition active:scale-[0.97]"
                >
                  Detonate
                  <span className="mt-0.5 block text-[0.65rem] font-medium normal-case tracking-normal text-slate-muted">now</span>
                </button>
              </div>
              <div className="mt-3 h-1 w-full overflow-hidden rounded bg-white/10" aria-hidden>
                <div className="h-full bg-gold transition-[width] duration-100 ease-linear" style={{ width: `${(oChoice.left / BANK.oChoiceSec) * 100}%` }} />
              </div>
              <p className="mt-1 text-[0.7rem] text-slate-muted" aria-live="polite">
                Game paused · detonates by itself in {Math.ceil(oChoice.left)}s
                <span className="hidden [@media(hover:hover)_and_(pointer:fine)]:inline"> · Q save · Enter detonate</span>
              </p>
            </div>
          </div>
        )}

        {phase === "over" && summary && (
          <div
            className={`absolute inset-0 z-20 flex flex-col gap-3 overflow-y-auto bg-navy/90 p-4 backdrop-blur-sm ${immersive ? "mx-auto max-w-[560px] bg-navy/95" : ""}`}
            style={
              immersive
                ? {
                    paddingTop: "max(16px, calc(env(safe-area-inset-top) + 8px))",
                    paddingLeft: "max(16px, env(safe-area-inset-left))",
                    paddingRight: "max(16px, env(safe-area-inset-right))",
                  }
                : undefined
            }
            data-testid="sf-over"
          >
            <div className="flex items-end justify-between gap-3">
              <div className="shrink-0">
                <p className="card-label text-lavender">Run over · distance</p>
                <p className="font-mono text-3xl font-semibold leading-tight text-white" data-testid="sf-final">
                  {formatDistance(summary.distance).value}
                  <span className="ml-1.5 whitespace-nowrap text-sm font-medium text-electric-dim">{formatDistance(summary.distance).unit}</span>
                </p>
              </div>
              <div className="min-w-0 shrink pb-1 text-right text-xs text-slate-muted">
                {newBest ? (
                  <span className="inline-block rounded-full bg-gold px-2.5 py-0.5 text-xs font-bold text-navy" data-testid="sf-newbest">New best!</span>
                ) : (
                  <>Your best: <span className="whitespace-nowrap font-mono text-white">{formatDistance(best).text}</span></>
                )}
                <br />
                {Math.round(summary.durationSec)}s · {starsMade} {starsMade === 1 ? "star" : "stars"} · {summary.kills} {summary.kills === 1 ? "hazard" : "hazards"}
              </div>
            </div>
            <p className="-mt-1 text-sm text-slate" data-testid="sf-beststar">
              Best star:{" "}
              {topType ? (
                <>
                  <span className="font-mono font-semibold" style={{ color: SPECTRAL[topType].color }}>{topType}</span> · {STAR_TEACH[topType].name}
                </>
              ) : (
                <span className="text-slate-muted">none made this run</span>
              )}
            </p>

            {qualifies && post !== "done" && post !== "lost" && (
              <form onSubmit={submitScore} className="rounded-xl border border-gold/40 bg-gold/[0.06] p-3" data-testid="sf-name-form">
                <p className="text-sm font-semibold text-gold">That run makes the all-time top {LB.top}!</p>
                <div className="mt-2 flex gap-2">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value.replace(/[^\p{L}\p{N} _.\-]/gu, "").slice(0, LB.nameMax))}
                    maxLength={LB.nameMax}
                    placeholder="Display name"
                    aria-label={`Display name for the top ${LB.top} board`}
                    data-testid="sf-name"
                    className="min-w-0 flex-1 rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-gold"
                  />
                  <button
                    type="submit"
                    data-testid="sf-post"
                    disabled={post === "sending" || !name.trim() || handleBad}
                    className="rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-navy disabled:opacity-50"
                  >
                    {post === "sending" ? "Posting…" : "Post"}
                  </button>
                </div>
                <p className="mt-1 text-[0.7rem] text-slate-muted">Any name you like · up to {LB.nameMax} letters/numbers. Shown publicly.</p>

                <div className="mt-3 border-t border-white/10 pt-2.5">
                  <p className="text-[0.72rem] text-slate" id="sf-social-label">
                    Add your social handle <span className="text-slate-muted">(optional)</span>
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5" role="radiogroup" aria-labelledby="sf-social-label" data-testid="sf-social">
                    {(["none", ...SOCIAL_IDS] as const).map((id) => {
                      const on = id === socialP;
                      return (
                        <button
                          key={id}
                          type="button"
                          role="radio"
                          aria-checked={on}
                          aria-label={id === "none" ? "No social handle" : SOCIALS[id].label}
                          title={id === "none" ? "None" : SOCIALS[id].label}
                          data-testid={`sf-social-${id}`}
                          onClick={() => setSocialP(id)}
                          className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                            on ? "border-gold bg-gold/20 text-gold shadow-[0_0_14px_rgba(245,197,66,0.35)]" : "border-white/15 bg-black/30 text-slate hover:text-white"
                          }`}
                        >
                          <SocialGlyph id={id} size={17} />
                        </button>
                      );
                    })}
                    <span className="ml-1 text-[0.68rem] text-slate-muted">{socialP === "none" ? "None" : SOCIALS[socialP].label}</span>
                  </div>
                  {socialP !== "none" && (
                    <div className="mt-2">
                      <div className={`flex overflow-hidden rounded-lg border bg-black/40 ${handleBad ? "border-red-300/70" : "border-gold/60 focus-within:border-gold"}`}>
                        <span className="flex items-center gap-1.5 border-r border-white/10 bg-white/[0.04] px-2.5 text-sm text-slate" aria-hidden>
                          <SocialGlyph id={socialP} size={14} />
                          {SOCIALS[socialP].prefix}
                        </span>
                        <input
                          value={handle}
                          onChange={(e) => setHandle(e.target.value.replace(/\s/g, "").replace(/^@+/, "").slice(0, SOCIALS[socialP].max + 1))}
                          placeholder="yourhandle"
                          aria-label={`${SOCIALS[socialP].label} handle`}
                          aria-invalid={handleBad}
                          autoCapitalize="none"
                          autoCorrect="off"
                          spellCheck={false}
                          inputMode="text"
                          data-testid="sf-handle"
                          className="min-w-0 flex-1 bg-transparent px-2.5 py-2 font-mono text-sm text-white outline-none"
                        />
                      </div>
                      <p className={`mt-1 text-[0.68rem] ${handleBad ? "text-red-300" : "text-slate-muted"}`} data-testid="sf-handle-hint">
                        {handleBad
                          ? `${SOCIALS[socialP].label} handles: ${SOCIALS[socialP].rule}.`
                          : `Shown as a tiny ${SOCIALS[socialP].label} logo next to your name on the board. Leave empty to skip.`}
                      </p>
                    </div>
                  )}
                </div>
                {post === "error" && <p className="mt-1 text-xs text-red-300">{postMsg}</p>}
              </form>
            )}
            {(post === "done" || post === "lost") && (
              <p className={`text-sm ${post === "done" ? "text-gold" : "text-slate"}`}>{postMsg}</p>
            )}

            <TopBoard top={top} available={boardOk} highlightDistance={post === "done" ? summary.distance : undefined} />

            <div className="rounded-xl border border-white/10 bg-black/30 p-3">
              <p className="card-label mb-2">Stars made</p>
              {starsMade === 0 ? (
                <p className="text-xs text-slate-muted">No stars made — cruise speed only. Detonate a star for a speed boost next time.</p>
              ) : (
                <table className="w-full text-sm">
                  <tbody>
                    {SPECTRAL_ORDER.filter((k) => summary.counts[k] > 0).map((k) => (
                      <tr key={k} className="text-slate">
                        <td className="py-0.5">
                          <span className="font-mono font-semibold" style={{ color: SPECTRAL[k].color }}>{k}</span>{" "}
                          <span className="text-slate-muted">{STAR_TEACH[k].name}</span>
                        </td>
                        <td className="py-0.5 text-right font-mono text-white">× {summary.counts[k]}</td>
                        <td className="py-0.5 text-right font-mono text-gold">boost ×{fmt(SPECTRAL[k].boost)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {summary.unused.length > 0 && (
                <p className="mt-1 text-xs text-slate-muted" data-testid="sf-unused">
                  Saved but never used: <span className="font-mono">{summary.unused.join(", ")}</span> — deploy saved stars before your last paw goes.
                </p>
              )}
              {summary.bestChain > 1 && (
                <p className="mt-1 text-xs text-slate-muted">Best chain: ×{chainMultiplier(summary.bestChain - 1)} (scales the boost)</p>
              )}
            </div>

            {topType && (
              <p className="rounded-xl border border-lavender/20 bg-lavender/[0.06] p-3 text-xs leading-relaxed text-slate">
                <span className="font-semibold text-lavender">{topType} — {STAR_TEACH[topType].name}.</span>{" "}
                {STAR_TEACH[topType].fact} {STAR_TEACH[topType].remnant}
              </p>
            )}

            <div
              className="sticky bottom-0 -mx-4 -mb-4 mt-auto flex items-center justify-between gap-3 bg-navy px-4 py-3"
              style={immersive ? { paddingBottom: "max(12px, env(safe-area-inset-bottom))" } : undefined}
            >
              {immersive ? (
                <button type="button" onClick={exitImmersive} data-testid="sf-back" className="rounded-full border border-white/20 px-4 py-2.5 text-sm text-slate hover:text-white">
                  Back to page
                </button>
              ) : (
                <Link href="/" className="text-sm text-electric hover:underline">Back to Home</Link>
              )}
              <button type="button" onClick={start} data-testid="sf-again" className="rounded-full bg-electric px-6 py-2.5 text-sm font-semibold text-navy transition hover:bg-white">
                Play again
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Readout + controls (float over the bottom of the game in full screen) */}
      <div
        ref={ctrlRef}
        className={
          immersive
            ? `pointer-events-none absolute inset-x-0 bottom-0 z-10 ${phase === "over" ? "hidden" : ""} bg-gradient-to-t from-[#020617]/70 via-[#020617]/25 to-transparent pt-6`
            : ""
        }
        style={
          immersive
            ? {
                paddingBottom: "max(10px, env(safe-area-inset-bottom))",
                paddingLeft: "max(10px, env(safe-area-inset-left))",
                paddingRight: "max(10px, env(safe-area-inset-right))",
              }
            : undefined
        }
      >
      {/* Current star readout */}
      <div className={`mt-2 flex items-center justify-between gap-2 text-xs ${immersive ? "mx-auto w-full max-w-[560px] [@media(max-height:500px)]:hidden [text-shadow:0_1px_3px_rgba(0,0,0,0.9)] [&_button]:pointer-events-auto [&_button]:bg-black/40" : ""}`} aria-live="off">
        <p className="text-slate-muted">
          Growing: <span className="font-mono font-semibold" style={{ color: typeSpec.color }}>{phase === "playing" ? hud.type : "–"}</span>
          {phase === "playing" && (
            <span> · {STAR_TEACH[hud.type].name} · boost ×{fmt(typeSpec.boost)} · {typeSpec.remnantName}</span>
          )}
        </p>
        {phase === "playing" && (
          <span className="flex shrink-0 gap-1.5">
            {!immersive && (
              <button type="button" onClick={enterImmersive} data-testid="sf-enter-full" className="rounded-full border border-white/15 px-3 py-1 text-slate hover:text-white">
                Full screen
              </button>
            )}
            <button type="button" onClick={() => setPaused(!userPausedRef.current)} className="rounded-full border border-white/15 px-3 py-1 text-slate hover:text-white">
              {paused ? "Resume" : "Pause"}
            </button>
          </span>
        )}
      </div>

      {/* Saved stars: tap a slot to detonate that star right now */}
      <div
        className={`mt-2 flex items-center justify-center gap-2 ${immersive ? "mx-auto w-full max-w-[560px] [&_button]:pointer-events-auto [text-shadow:0_1px_3px_rgba(0,0,0,0.9)]" : ""}`}
        data-testid="sf-bank"
      >
        <span className="card-label shrink-0 leading-none">Saved</span>
        {Array.from({ length: BANK.slots }, (_, i) => {
          const k = hud.bank[i];
          return k ? (
            <button
              key={i}
              type="button"
              data-testid={`sf-slot-${i}`}
              disabled={phase !== "playing" || !hud.canDeploy}
              onPointerDown={(e) => {
                e.preventDefault();
                deployStar(i);
              }}
              onContextMenu={(e) => e.preventDefault()}
              aria-label={`Detonate saved ${k} star`}
              className="flex touch-none items-center gap-1.5 rounded-full border-2 bg-black/50 px-3 py-1 text-xs font-semibold text-white transition active:scale-[0.95] disabled:opacity-60"
              style={{ borderColor: SPECTRAL[k].color, boxShadow: `0 0 14px ${SPECTRAL[k].glow}` }}
            >
              <span className="font-mono text-sm font-bold" style={{ color: SPECTRAL[k].color }}>{k}</span>
              <span className="text-[0.65rem] font-medium text-slate">tap to detonate</span>
            </button>
          ) : (
            <span key={i} data-testid={`sf-slot-${i}`} className="rounded-full border border-dashed border-white/20 bg-black/30 px-3 py-1 text-[0.65rem] text-slate-muted">
              empty
            </span>
          );
        })}
      </div>

      {/* Controls */}
      <div className={`mt-2 grid grid-cols-[1fr_0.95fr_1.3fr] gap-2 sm:gap-3 ${immersive ? "mx-auto w-full max-w-[560px] [@media(max-height:500px)]:max-w-[400px] [&_button]:pointer-events-auto [&_button]:backdrop-blur-[2px]" : ""}`}>
        <button
          type="button"
          data-testid="sf-compress"
          disabled={phase !== "playing"}
          aria-pressed={compressOn}
          onPointerDown={onCompressDown}
          onPointerUp={onCompressUp}
          onPointerCancel={onCompressUp}
          onContextMenu={(e) => e.preventDefault()}
          className={`touch-none rounded-2xl border px-3 ${immersive ? "py-3 [@media(max-height:500px)]:py-1.5" : "py-5"} text-sm font-bold uppercase tracking-wide transition disabled:opacity-40 ${
            compressOn
              ? "border-electric bg-electric/25 text-electric shadow-[0_0_24px_rgba(62,207,255,0.35)]"
              : "border-white/20 bg-white/[0.05] text-slate"
          }`}
        >
          Compress
          <span className="mt-0.5 block text-[0.65rem] font-medium normal-case tracking-normal text-slate-muted [@media(max-height:500px)]:hidden">
            {compressUi.latched ? "on — tap to release" : "hold · or tap to toggle"}
          </span>
        </button>
        <button
          type="button"
          data-testid="sf-save"
          disabled={phase !== "playing"}
          onPointerDown={(e) => {
            e.preventDefault();
            saveStar();
          }}
          onContextMenu={(e) => e.preventDefault()}
          className={`touch-none rounded-2xl border px-2 ${immersive ? "py-3 [@media(max-height:500px)]:py-1.5" : "py-5"} text-sm font-bold uppercase tracking-wide transition active:scale-[0.97] disabled:opacity-40 ${
            hud.canSave ? "border-sky-300/70 bg-sky-300/10 text-sky-100" : "border-white/20 bg-white/[0.05] text-slate"
          }`}
        >
          Save star
          <span className="mt-0.5 block text-[0.65rem] font-medium normal-case tracking-normal text-slate-muted [@media(max-height:500px)]:hidden">
            {hud.bank.length >= BANK.slots ? "bank full" : hud.canSave ? `keep ${hud.type} · ${hud.bank.length}/${BANK.slots}` : `${BANK.minType} or bigger · ${hud.bank.length}/${BANK.slots}`}
          </span>
        </button>
        <button
          type="button"
          data-testid="sf-detonate"
          disabled={phase !== "playing"}
          onPointerDown={(e) => {
            e.preventDefault();
            detonate();
          }}
          onContextMenu={(e) => e.preventDefault()}
          className={`touch-none rounded-2xl border-2 px-3 ${immersive ? "py-3 [@media(max-height:500px)]:py-1.5" : "py-5"} text-base font-extrabold uppercase tracking-wide transition active:scale-[0.97] disabled:opacity-40 sm:text-lg sm:tracking-wider ${
            hud.canDet
              ? "border-gold bg-gold/25 text-gold shadow-[0_0_28px_rgba(245,197,66,0.4)]"
              : "border-white/20 bg-white/[0.05] text-slate"
          }`}
        >
          Detonate
          <span className="mt-0.5 block text-[0.65rem] font-medium normal-case tracking-normal text-slate-muted [@media(max-height:500px)]:hidden">
            {hud.canDet ? `make ${hud.type} · boost ×${fmt(typeSpec.boost * hud.chain)}` : "gather more gas"}
          </span>
        </button>
      </div>
      </div>
      </div>

      {/* Star guide */}
      <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4" aria-labelledby="star-guide">
        <h2 id="star-guide" className="text-base font-semibold text-white">How stars form — and what they leave behind</h2>
        {STAR_FORM_INTRO.map((p) => (
          <p key={p} className="mt-2 text-sm leading-relaxed text-slate">{p}</p>
        ))}
        <ul className="mt-3 space-y-2">
          {SPECTRAL_ORDER.map((k) => (
            <li key={k} className="rounded-xl border border-white/10 bg-black/20 p-3 text-xs leading-relaxed text-slate">
              <p className="flex flex-wrap items-center gap-2">
                <span className="rounded-md px-2 py-0.5 font-mono text-sm font-bold text-navy" style={{ background: SPECTRAL[k].color }}>{k}</span>
                <span className="font-semibold text-white">{STAR_TEACH[k].name}</span>
                <span className="text-slate-muted">boost ×{fmt(SPECTRAL[k].boost)} · in game: {SPECTRAL[k].remnantName}</span>
              </p>
              <p className="mt-1">{STAR_TEACH[k].fact}</p>
              <p className="mt-0.5 text-slate-muted">{STAR_TEACH[k].remnant}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-slate-muted">{STAR_FORM_NOTE}</p>

        <h3 className="mt-5 text-sm font-semibold text-white">Light units: how far is far?</h3>
        <p className="mt-1 text-xs leading-relaxed text-slate">{DISTANCE_TEACH.intro}</p>
        <ul className="mt-2 space-y-1.5">
          {DISTANCE_TEACH.units.map((u) => (
            <li key={u.unit} className="rounded-xl border border-electric/15 bg-black/20 px-3 py-2 text-xs leading-relaxed text-slate">
              <span className="font-semibold text-white">{u.unit}</span> — {u.fact}
            </li>
          ))}
        </ul>

        <h3 className="mt-5 text-sm font-semibold text-white">What you are flying through</h3>
        <p className="mt-1 text-xs leading-relaxed text-slate">{STAR_FORM_TRAVEL}</p>
        <ul className="mt-2 space-y-2">
          {OBSTACLE_TEACH.map((o) => (
            <li key={o.name} className="rounded-xl border border-rose-300/20 bg-black/20 p-3 text-xs leading-relaxed text-slate">
              <p className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-white">{o.name}</span>
                <span className="text-slate-muted">in game: {o.game}</span>
              </p>
              <p className="mt-1">{o.fact}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
