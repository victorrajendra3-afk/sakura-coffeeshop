import React, { useCallback, useEffect, useRef } from 'react';
import { isCoarsePointerDevice, prefersReducedMotion } from '../utils/motion';

export type SplashEffectKind =
  | 'default'
  | 'ice-double'
  | 'ice-light'
  | 'no-ice'
  | 'extra-shot'
  | 'sakura-foam'
  | 'oat-milk';

interface PourStageColor {
  startAt: number;
  streamCore: string;
  streamEdge: string;
  streamHighlight: string;
  dropletColors: string[];
  foamColor: string;
  rippleColor: string;
}

interface DrinkCraftProfile {
  glassLeft: number;
  glassRight: number;
  rimY: number;
  liquidTopY: number;
  bottomY: number;
  topGarnishMaskY?: number;
  bgTop: string;
  bgMid: string;
  bgTable: string;
  tableY: number;
  pourStages: PourStageColor[];
  signature: 'crema' | 'matcha' | 'sakura' | 'caramel';
  caramelFinish?: boolean;
}

const DRINK_PROFILES: Record<string, DrinkCraftProfile> = {
  'kyoto-americano': {
    glassLeft: 0.352,
    glassRight: 0.652,
    rimY: 0.176,
    liquidTopY: 0.252,
    bottomY: 0.855,
    bgTop: '#F0E7DA',
    bgMid: '#F1E7DB',
    bgTable: '#EFE0CB',
    tableY: 0.68,
    signature: 'crema',
    pourStages: [
      {
        startAt: 0,
        streamCore: '#4B1D0C',
        streamEdge: '#9E5322',
        streamHighlight: 'rgba(246, 214, 168, 0.78)',
        dropletColors: ['#4E200E', '#8E4924', '#C67B2E', '#E8C594'],
        foamColor: 'rgba(240, 212, 170, 0.9)',
        rippleColor: 'rgba(248, 228, 194, 0.82)',
      },
    ],
  },
  'matcha-latte': {
    glassLeft: 0.33,
    glassRight: 0.668,
    rimY: 0.13,
    liquidTopY: 0.198,
    bottomY: 0.865,
    bgTop: '#E9DCC8',
    bgMid: '#E6D6BE',
    bgTable: '#F2D5AB',
    tableY: 0.57,
    signature: 'matcha',
    pourStages: [
      {
        startAt: 0,
        streamCore: '#FBF7EE',
        streamEdge: '#E8DEC9',
        streamHighlight: 'rgba(255, 255, 255, 0.92)',
        dropletColors: ['#FAF6EC', '#EFE5D1', '#DFD1B8', '#FFFFFF'],
        foamColor: 'rgba(252, 248, 240, 0.92)',
        rippleColor: 'rgba(255, 252, 245, 0.85)',
      },
      {
        startAt: 0.48,
        streamCore: '#3E6E27',
        streamEdge: '#73A645',
        streamHighlight: 'rgba(222, 242, 188, 0.82)',
        dropletColors: ['#3F6B2B', '#64923D', '#93BA64', '#E6EED5'],
        foamColor: 'rgba(220, 236, 194, 0.92)',
        rippleColor: 'rgba(235, 245, 218, 0.85)',
      },
    ],
  },
  'iced-sakura-latte': {
    glassLeft: 0.34,
    glassRight: 0.66,
    rimY: 0.168,
    liquidTopY: 0.195,
    bottomY: 0.835,
    topGarnishMaskY: 0.092,
    bgTop: '#ECE2D2',
    bgMid: '#E3D5C1',
    bgTable: '#F5EDE1',
    tableY: 0.59,
    signature: 'sakura',
    pourStages: [
      {
        startAt: 0,
        streamCore: '#F6CCD8',
        streamEdge: '#E692AC',
        streamHighlight: 'rgba(255, 247, 250, 0.9)',
        dropletColors: ['#D97695', '#EE9EB6', '#FAD5E0', '#FFF4F7'],
        foamColor: 'rgba(252, 224, 234, 0.92)',
        rippleColor: 'rgba(255, 240, 246, 0.85)',
      },
      {
        startAt: 0.7,
        streamCore: '#FBDCE6',
        streamEdge: '#F0AEBF',
        streamHighlight: 'rgba(255, 255, 255, 0.94)',
        dropletColors: ['#E68CA7', '#F6C2D1', '#FCE3EB', '#FFFFFF'],
        foamColor: 'rgba(254, 232, 240, 0.95)',
        rippleColor: 'rgba(255, 245, 249, 0.9)',
      },
    ],
  },
  'caramel-macchiato': {
    glassLeft: 0.318,
    glassRight: 0.68,
    rimY: 0.118,
    liquidTopY: 0.156,
    bottomY: 0.855,
    bgTop: '#E5D3BD',
    bgMid: '#E8D5BC',
    bgTable: '#F6EDE2',
    tableY: 0.56,
    signature: 'caramel',
    caramelFinish: true,
    pourStages: [
      {
        startAt: 0,
        streamCore: '#FAF5EB',
        streamEdge: '#E6D6BE',
        streamHighlight: 'rgba(255, 255, 255, 0.92)',
        dropletColors: ['#FAF4EA', '#ECDDC6', '#DFC9AC', '#FFFFFF'],
        foamColor: 'rgba(252, 245, 234, 0.92)',
        rippleColor: 'rgba(255, 250, 242, 0.85)',
      },
      {
        startAt: 0.44,
        streamCore: '#5A250E',
        streamEdge: '#AE6128',
        streamHighlight: 'rgba(246, 214, 170, 0.8)',
        dropletColors: ['#6E3114', '#A85A24', '#DA8D40', '#F6E5CE'],
        foamColor: 'rgba(246, 228, 204, 0.92)',
        rippleColor: 'rgba(252, 236, 216, 0.84)',
      },
      {
        startAt: 0.84,
        streamCore: '#B55B14',
        streamEdge: '#E69F46',
        streamHighlight: 'rgba(255, 244, 214, 0.9)',
        dropletColors: ['#A24E12', '#CF7829', '#EDA94E', '#FAF0DC'],
        foamColor: 'rgba(248, 232, 206, 0.92)',
        rippleColor: 'rgba(252, 238, 216, 0.88)',
      },
    ],
  },
};

const DEFAULT_PROFILE: DrinkCraftProfile = DRINK_PROFILES['kyoto-americano'];

interface FallingIceCube {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vrot: number;
  targetFloorY: number;
  settled: boolean;
  bounced: boolean;
  buoyancyOffset: number;
  bobPhase: number;
  alpha: number;
  delay: number;
  spawned: boolean;
}

interface Droplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  gravity: number;
}

interface Ripple {
  x: number;
  y: number;
  rx: number;
  maxRx: number;
  color: string;
  life: number;
  maxLife: number;
}

interface CrownArc {
  x: number;
  y: number;
  angle: number;
  spread: number;
  height: number;
  color: string;
  life: number;
  maxLife: number;
}

interface GarnishParticle {
  kind: 'matcha' | 'sakura' | 'caramel' | 'bubble' | 'mist';
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vrot: number;
  flip: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  stopY?: number;
}

interface PourCycle {
  mode: 'full-craft' | 'topping-pour';
  elapsed: number;
  pourStart: number;
  pourEnd: number;
  streamCutoffEnd: number;
  totalDuration: number;
  fillProgress: number;
  veilAlpha: number;
  fastFinish: boolean;
  lastSplashAt: number;
  garnishSpawned: boolean;
  finalImpactFired: boolean;
  iceCount: number;
  toppingStyle?: PourStageColor;
  toppingGarnish?: DrinkCraftProfile['signature'];
}

interface CachedGradients {
  key: string;
  bgGrad: CanvasGradient;
  wallGrad: CanvasGradient;
}

export interface DrinkSplashOverlayProps {
  drinkId: string;
  /** Aktifkan mode hover (meracik minuman dari awal saat kursor masuk & ulang lembut saat diam) */
  active: boolean;
  /** Hentikan dan bersihkan kanvas segera (mis. saat tertutup modal lain) */
  paused?: boolean;
  /** Jenis efek saat mode hover aktif */
  hoverKind?: SplashEffectKind;
  /** Naikkan angka ini untuk memicu siklus animasi secara eksplisit */
  burstNonce?: number;
  /** Jenis efek untuk burst eksplisit */
  burstKind?: SplashEffectKind;
  /** Jeda istirahat setelah minuman selesai diracik sebelum mengulang saat kursor diam (ms) */
  repeatIntervalMs?: number;
  /** Dipanggil saat benturan es / akhir tuangan (untuk micro-recoil gelas) */
  onImpact?: () => void;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function getActivePourStage(
  stages: PourStageColor[],
  fillProgress: number
): PourStageColor {
  let chosen = stages[0];
  for (let i = 0; i < stages.length; i++) {
    if (fillProgress >= stages[i].startAt) {
      chosen = stages[i];
    }
  }
  return chosen;
}

export const DrinkSplashOverlay: React.FC<DrinkSplashOverlayProps> = ({
  drinkId,
  active,
  paused = false,
  hoverKind = 'default',
  burstNonce = 0,
  burstKind = 'default',
  repeatIntervalMs = 4200,
  onImpact,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wasActiveRef = useRef(false);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const onImpactRef = useRef(onImpact);
  onImpactRef.current = onImpact;

  const profileRef = useRef<DrinkCraftProfile>(
    DRINK_PROFILES[drinkId] ?? DEFAULT_PROFILE
  );
  profileRef.current = DRINK_PROFILES[drinkId] ?? DEFAULT_PROFILE;

  const drinkIdRef = useRef(drinkId);
  drinkIdRef.current = drinkId;

  const stateRef = useRef({
    cycle: null as PourCycle | null,
    cubes: [] as FallingIceCube[],
    droplets: [] as Droplet[],
    ripples: [] as Ripple[],
    crowns: [] as CrownArc[],
    garnishes: [] as GarnishParticle[],
    cachedGradients: null as CachedGradients | null,
    rafId: 0,
    lastTime: 0,
    width: 0,
    height: 0,
    isMobile: false,
    reducedMotion: false,
  });

  const stopAndClear = useCallback(() => {
    const s = stateRef.current;
    if (s.rafId !== 0) {
      cancelAnimationFrame(s.rafId);
      s.rafId = 0;
    }
    s.cycle = null;
    s.cubes = [];
    s.droplets = [];
    s.ripples = [];
    s.crowns = [];
    s.garnishes = [];

    const canvas = canvasRef.current;
    if (canvas && s.width > 0 && s.height > 0) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, s.width, s.height);
    }
  }, []);

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return false;
    const cssWidth = canvas.clientWidth;
    const cssHeight = canvas.clientHeight;
    if (cssWidth < 10 || cssHeight < 10) return false;

    const s = stateRef.current;
    // Turunkan DPR di perangkat mobile agar tetap tajam tetapi hemat 55% pixel fill GPU
    const maxDpr = s.isMobile ? 1.35 : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const targetW = Math.round(cssWidth * dpr);
    const targetH = Math.round(cssHeight * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
      s.cachedGradients = null;
    }
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    s.width = cssWidth;
    s.height = cssHeight;
    return true;
  }, []);

  const spawnSplash = useCallback(
    (
      impactX: number,
      impactY: number,
      intensity: number,
      stage: PourStageColor,
      fireRecoil = false
    ) => {
      const s = stateRef.current;
      const scale = Math.max(0.75, s.width / 220);

      s.ripples.push({
        x: impactX,
        y: impactY,
        rx: 4 * scale,
        maxRx: (18 + intensity * 14) * scale,
        color: stage.rippleColor,
        life: 0,
        maxLife: 0.36,
      });

      const crownCount = s.isMobile ? 1 : intensity > 0.7 ? 2 : 1;
      for (let i = 0; i < crownCount; i++) {
        const dir = i === 0 ? -1 : 1;
        s.crowns.push({
          x: impactX + dir * (3 + Math.random() * 4) * scale,
          y: impactY,
          angle: dir * (0.24 + Math.random() * 0.25),
          spread: (6 + Math.random() * 5) * scale * intensity,
          height: (12 + Math.random() * 11) * scale * intensity,
          color: stage.dropletColors[i % stage.dropletColors.length],
          life: 0,
          maxLife: 0.22 + Math.random() * 0.06,
        });
      }

      const density = s.isMobile ? 0.65 : 1;
      const dropCount = Math.max(
        2,
        Math.round((5 + Math.random() * 4) * intensity * density)
      );
      for (let i = 0; i < dropCount; i++) {
        const angleSpread = -Math.PI / 2 + (Math.random() - 0.5) * 1.5;
        const speed = (90 + Math.random() * 135) * scale * intensity;
        const color =
          i % 3 === 0
            ? stage.foamColor
            : stage.dropletColors[
                Math.floor(Math.random() * stage.dropletColors.length)
              ];
        s.droplets.push({
          x: impactX + (Math.random() - 0.5) * 10 * scale,
          y: impactY - 1,
          vx: Math.cos(angleSpread) * speed * 0.62,
          vy: Math.sin(angleSpread) * speed,
          radius: (1.3 + Math.random() * 2.1) * scale,
          color,
          alpha: 0.92,
          life: 0,
          maxLife: 0.34 + Math.random() * 0.2,
          gravity: 560 * scale,
        });
      }

      if (fireRecoil) {
        onImpactRef.current?.();
      }
    },
    []
  );

  const spawnSignatureGarnish = useCallback(
    (
      signature: DrinkCraftProfile['signature'],
      centerX: number,
      rimY: number,
      halfW: number
    ) => {
      const s = stateRef.current;
      const scale = Math.max(0.75, s.width / 220);

      const mistCount = s.isMobile ? 2 : 3;
      for (let i = 0; i < mistCount; i++) {
        s.garnishes.push({
          kind: 'mist',
          x: centerX + (Math.random() - 0.5) * halfW * 1.3,
          y: rimY - 3 * scale,
          vx: (Math.random() - 0.5) * 12 * scale,
          vy: -(15 + Math.random() * 14) * scale,
          size: (11 + Math.random() * 8) * scale,
          rot: 0,
          vrot: 0,
          flip: 0,
          color: '#FFFFFF',
          alpha: 0.16,
          life: 0,
          maxLife: 0.68 + Math.random() * 0.22,
        });
      }

      if (signature === 'matcha') {
        const greens = ['#3F6B2B', '#5E8E3B', '#84B055', '#B5D387'];
        const count = s.isMobile ? 10 : 16;
        for (let i = 0; i < count; i++) {
          s.garnishes.push({
            kind: 'matcha',
            x: centerX + (Math.random() - 0.5) * halfW * 1.4,
            y: rimY - (24 + Math.random() * 38) * scale,
            vx: (Math.random() - 0.5) * 12 * scale,
            vy: (28 + Math.random() * 26) * scale,
            size: (1.2 + Math.random() * 1.7) * scale,
            rot: Math.random() * Math.PI,
            vrot: (Math.random() - 0.5) * 2,
            flip: Math.random() * Math.PI,
            color: greens[i % greens.length],
            alpha: 0.9,
            life: 0,
            maxLife: 0.75 + Math.random() * 0.3,
            stopY: rimY + (Math.random() * 4 - 2) * scale,
          });
        }
      } else if (signature === 'sakura') {
        const pinks = ['#FAD4DF', '#F5AFC3', '#FCE6ED'];
        for (let i = 0; i < 3; i++) {
          s.garnishes.push({
            kind: 'sakura',
            x: centerX + (Math.random() - 0.5) * halfW * 1.5,
            y: rimY - (28 + Math.random() * 30) * scale,
            vx: (Math.random() - 0.5) * 20 * scale,
            vy: (32 + Math.random() * 18) * scale,
            size: (4.6 + Math.random() * 2.2) * scale,
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 3.4,
            flip: Math.random() * Math.PI * 2,
            color: pinks[i % pinks.length],
            alpha: 0.95,
            life: 0,
            maxLife: 0.92 + Math.random() * 0.22,
            stopY: rimY + 2 * scale,
          });
        }
      } else if (signature === 'caramel') {
        const caramels = ['#A64F19', '#D17C30', '#E8A852'];
        const count = s.isMobile ? 5 : 7;
        for (let i = 0; i < count; i++) {
          s.garnishes.push({
            kind: 'caramel',
            x: centerX + (Math.random() - 0.5) * halfW * 1.1,
            y: rimY - (20 + Math.random() * 28) * scale,
            vx: (Math.random() - 0.5) * 8 * scale,
            vy: (82 + Math.random() * 52) * scale,
            size: (2.1 + Math.random() * 1.6) * scale,
            rot: 0,
            vrot: 0,
            flip: 0,
            color: caramels[i % caramels.length],
            alpha: 0.92,
            life: 0,
            maxLife: 0.48 + Math.random() * 0.2,
            stopY: rimY + 2 * scale,
          });
        }
      } else {
        const count = s.isMobile ? 6 : 10;
        for (let i = 0; i < count; i++) {
          s.garnishes.push({
            kind: 'bubble',
            x: centerX + (Math.random() - 0.5) * halfW * 1.3,
            y: rimY + (4 + Math.random() * 18) * scale,
            vx: (Math.random() - 0.5) * 7 * scale,
            vy: -(18 + Math.random() * 22) * scale,
            size: (1.4 + Math.random() * 1.7) * scale,
            rot: 0,
            vrot: 0,
            flip: 0,
            color: '#F4DFC0',
            alpha: 0.72,
            life: 0,
            maxLife: 0.65 + Math.random() * 0.28,
          });
        }
      }
    },
    []
  );

  const ensureLoop = useCallback(() => {
    const s = stateRef.current;
    if (s.rafId !== 0 || pausedRef.current) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    s.lastTime = performance.now();

    const getMaskGradients = (
      profile: DrinkCraftProfile,
      w: number,
      h: number
    ): CachedGradients => {
      const key = `${drinkIdRef.current}-${w}-${h}`;
      if (s.cachedGradients && s.cachedGradients.key === key) {
        return s.cachedGradients;
      }
      const left = w * profile.glassLeft;
      const right = w * profile.glassRight;
      const rimY = h * profile.rimY;
      const bottomY = h * profile.bottomY;
      const scale = Math.max(0.75, w / 220);
      const topMaskY = profile.topGarnishMaskY
        ? h * profile.topGarnishMaskY
        : rimY - 3 * scale;

      const bgGrad = ctx.createLinearGradient(0, topMaskY, 0, bottomY);
      bgGrad.addColorStop(0, profile.bgTop);
      bgGrad.addColorStop(
        Math.min(0.85, Math.max(0.2, profile.tableY - 0.14)),
        profile.bgMid
      );
      bgGrad.addColorStop(
        Math.min(0.96, Math.max(0.4, profile.tableY + 0.06)),
        profile.bgTable
      );
      bgGrad.addColorStop(1, profile.bgTable);

      const wallGrad = ctx.createLinearGradient(left, 0, right, 0);
      wallGrad.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
      wallGrad.addColorStop(0.11, 'rgba(255, 255, 255, 0.16)');
      wallGrad.addColorStop(0.28, 'rgba(255, 255, 255, 0.02)');
      wallGrad.addColorStop(0.76, 'rgba(92, 68, 52, 0.04)');
      wallGrad.addColorStop(0.92, 'rgba(255, 255, 255, 0.24)');
      wallGrad.addColorStop(1, 'rgba(255, 255, 255, 0.48)');

      s.cachedGradients = { key, bgGrad, wallGrad };
      return s.cachedGradients;
    };

    const drawCrystalCube = (cube: FallingIceCube) => {
      if (!cube.spawned || cube.alpha <= 0.02) return;
      ctx.save();
      ctx.translate(cube.x, cube.y);
      ctx.rotate(cube.rot);
      ctx.globalAlpha = cube.alpha * 0.9;

      const half = cube.size / 2;
      const r = cube.size * 0.24;

      ctx.beginPath();
      ctx.moveTo(-half + r, -half);
      ctx.lineTo(half - r, -half);
      ctx.quadraticCurveTo(half, -half, half, -half + r);
      ctx.lineTo(half, half - r);
      ctx.quadraticCurveTo(half, half, half - r, half);
      ctx.lineTo(-half + r, half);
      ctx.quadraticCurveTo(-half, half, -half, half - r);
      ctx.lineTo(-half, -half + r);
      ctx.quadraticCurveTo(-half, -half, -half + r, -half);
      ctx.closePath();

      // Hindari createLinearGradient per kubus per frame di HP
      ctx.fillStyle = 'rgba(236, 247, 255, 0.56)';
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.86)';
      ctx.lineWidth = 1.05;
      ctx.stroke();

      // Faset kilau sudut kiri atas
      ctx.beginPath();
      ctx.moveTo(-half * 0.56, -half * 0.56);
      ctx.lineTo(half * 0.42, -half * 0.56);
      ctx.lineTo(-half * 0.56, half * 0.36);
      ctx.closePath();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.fill();

      // Kilau sudut kanan bawah
      ctx.beginPath();
      ctx.moveTo(half * 0.5, half * 0.14);
      ctx.lineTo(half * 0.5, half * 0.5);
      ctx.lineTo(half * 0.14, half * 0.5);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.52)';
      ctx.lineWidth = 0.95;
      ctx.stroke();

      ctx.restore();
    };

    const drawMiniSakuraPetal = (g: GarnishParticle, alpha: number) => {
      ctx.save();
      ctx.translate(g.x, g.y);
      ctx.rotate(g.rot);
      const scaleY = 0.45 + Math.abs(Math.cos(g.flip)) * 0.55;
      ctx.scale(1, scaleY);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = g.color;

      const sz = g.size;
      ctx.beginPath();
      ctx.moveTo(0, sz * 0.9);
      ctx.bezierCurveTo(
        -sz * 0.9,
        sz * 0.4,
        -sz * 0.88,
        -sz * 0.65,
        -sz * 0.2,
        -sz * 0.92
      );
      ctx.lineTo(0, -sz * 0.65);
      ctx.lineTo(sz * 0.2, -sz * 0.92);
      ctx.bezierCurveTo(
        sz * 0.88,
        -sz * 0.65,
        sz * 0.9,
        sz * 0.4,
        0,
        sz * 0.9
      );
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawEmptyGlassMask = (
      profile: DrinkCraftProfile,
      w: number,
      h: number,
      fillY: number,
      veilAlpha: number,
      wavePhase: number,
      fillProgress: number,
      stage: PourStageColor
    ) => {
      if (veilAlpha <= 0.01) return;

      const left = w * profile.glassLeft;
      const right = w * profile.glassRight;
      const glassW = right - left;
      const cx = (left + right) / 2;
      const rimY = h * profile.rimY;
      const bottomY = h * profile.bottomY;
      const scale = Math.max(0.75, w / 220);

      const waveAmp =
        fillProgress > 0.02 && fillProgress < 0.98
          ? (3.2 + Math.sin(wavePhase * 0.7) * 1.2) *
            scale *
            Math.sin(fillProgress * Math.PI)
          : 0.6 * scale;

      const topMaskY = profile.topGarnishMaskY
        ? h * profile.topGarnishMaskY
        : rimY - 3 * scale;

      const { bgGrad, wallGrad } = getMaskGradients(profile, w, h);

      ctx.save();
      ctx.globalAlpha = veilAlpha;

      ctx.beginPath();
      ctx.moveTo(left - 1, topMaskY);
      ctx.lineTo(right + 1, topMaskY);
      ctx.lineTo(right + 1, fillY);

      const segments = s.isMobile ? 10 : 16;
      for (let i = segments; i >= 0; i--) {
        const u = i / segments;
        const x = left + u * glassW;
        const wave =
          Math.sin(u * Math.PI * 2.5 + wavePhase) * waveAmp +
          Math.cos(u * Math.PI * 4 - wavePhase * 1.4) * (waveAmp * 0.35);
        ctx.lineTo(x, fillY + wave);
      }
      ctx.closePath();
      ctx.fillStyle = bgGrad;
      ctx.fill();

      // Dinding kaca silindris bening
      const visibleGlassH = Math.max(0, fillY - rimY);
      ctx.fillStyle = wallGrad;
      ctx.fillRect(left, rimY, glassW, visibleGlassH);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.36)';
      ctx.fillRect(
        left + glassW * 0.07,
        rimY + 4 * scale,
        Math.max(1.5, glassW * 0.045),
        Math.max(0, visibleGlassH - 6 * scale)
      );
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.fillRect(
        right - glassW * 0.11,
        rimY + 4 * scale,
        Math.max(1.2, glassW * 0.03),
        Math.max(0, visibleGlassH - 6 * scale)
      );

      ctx.strokeStyle = 'rgba(138, 114, 94, 0.28)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(left + 0.5, rimY);
      ctx.lineTo(left + 0.5, bottomY - 4 * scale);
      ctx.moveTo(right - 0.5, rimY);
      ctx.lineTo(right - 0.5, bottomY - 4 * scale);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
      ctx.lineWidth = 1.35 * scale;
      ctx.beginPath();
      ctx.ellipse(cx, rimY, glassW * 0.495, glassW * 0.085, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(142, 118, 98, 0.25)';
      ctx.lineWidth = 0.85 * scale;
      ctx.beginPath();
      ctx.ellipse(
        cx,
        rimY + 0.8 * scale,
        glassW * 0.495,
        glassW * 0.085,
        0,
        0,
        Math.PI
      );
      ctx.stroke();

      if (fillProgress > 0.02 && fillProgress < 0.99) {
        ctx.beginPath();
        for (let i = 0; i <= segments; i++) {
          const u = i / segments;
          const x = left + u * glassW;
          const wave =
            Math.sin(u * Math.PI * 2.5 + wavePhase) * waveAmp +
            Math.cos(u * Math.PI * 4 - wavePhase * 1.4) * (waveAmp * 0.35);
          if (i === 0) ctx.moveTo(x, fillY + wave);
          else ctx.lineTo(x, fillY + wave);
        }
        ctx.strokeStyle = stage.foamColor;
        ctx.lineWidth = 3.2 * scale;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = 1.1 * scale;
        ctx.stroke();
      }

      ctx.restore();
    };

    const drawPourStream = (
      streamX: number,
      topY: number,
      bottomY: number,
      widthPx: number,
      stage: PourStageColor,
      time: number
    ) => {
      if (bottomY <= topY + 2 || widthPx <= 0.4) return;
      ctx.save();

      const sway = Math.sin(time * 13) * (widthPx * 0.16);
      const midY = (topY + bottomY) * 0.5;
      const topHalf = widthPx * 0.62;
      const botHalf = widthPx * 0.46;

      ctx.beginPath();
      ctx.moveTo(streamX - topHalf, topY);
      ctx.quadraticCurveTo(
        streamX - botHalf * 1.08 + sway,
        midY,
        streamX - botHalf,
        bottomY
      );
      ctx.lineTo(streamX + botHalf, bottomY);
      ctx.quadraticCurveTo(
        streamX + botHalf * 1.08 + sway,
        midY,
        streamX + topHalf,
        topY
      );
      ctx.closePath();

      ctx.fillStyle = stage.streamCore;
      ctx.fill();

      // Pita pinggir & kilau terang tanpa alokasi gradient per frame
      ctx.beginPath();
      ctx.moveTo(streamX - topHalf * 0.15, topY);
      ctx.quadraticCurveTo(
        streamX - botHalf * 0.15 + sway,
        midY,
        streamX - botHalf * 0.12,
        bottomY
      );
      ctx.strokeStyle = stage.streamEdge;
      ctx.lineWidth = Math.max(1.2, widthPx * 0.34);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(streamX + topHalf * 0.22, topY);
      ctx.quadraticCurveTo(
        streamX + botHalf * 0.22 + sway,
        midY,
        streamX + botHalf * 0.18,
        bottomY
      );
      ctx.strokeStyle = stage.streamHighlight;
      ctx.lineWidth = Math.max(0.9, widthPx * 0.2);
      ctx.stroke();

      ctx.restore();
    };

    const tick = (now: number) => {
      if (pausedRef.current || document.hidden) {
        s.rafId = 0;
        return;
      }

      const dt = Math.min((now - s.lastTime) / 1000, 0.05);
      s.lastTime = now;

      const w = s.width;
      const h = s.height;
      const scale = Math.max(0.75, w / 220);
      const profile = profileRef.current;

      ctx.clearRect(0, 0, w, h);

      const left = w * profile.glassLeft;
      const right = w * profile.glassRight;
      const cx = (left + right) / 2;
      const halfW = (right - left) / 2;
      const liquidTopY = h * profile.liquidTopY;
      const bottomY = h * profile.bottomY;

      const cycle = s.cycle;
      let fillY = liquidTopY;
      let activeStage = profile.pourStages[0];

      if (cycle) {
        const timeScale = cycle.fastFinish ? 2.6 : 1;
        cycle.elapsed += dt * timeScale;

        if (cycle.mode === 'full-craft') {
          if (cycle.elapsed < 0.14) {
            cycle.veilAlpha = Math.min(1, cycle.elapsed / 0.14);
          } else if (cycle.elapsed <= cycle.pourEnd) {
            cycle.veilAlpha = 1;
          } else {
            const fadeT =
              (cycle.elapsed - cycle.pourEnd) /
              Math.max(0.01, cycle.totalDuration - cycle.pourEnd);
            cycle.veilAlpha = Math.max(0, 1 - fadeT);
          }

          if (cycle.elapsed <= cycle.pourStart) {
            cycle.fillProgress = 0;
          } else if (cycle.elapsed >= cycle.pourEnd) {
            cycle.fillProgress = 1;
          } else {
            const rawT =
              (cycle.elapsed - cycle.pourStart) /
              (cycle.pourEnd - cycle.pourStart);
            cycle.fillProgress = easeInOutCubic(rawT);
          }

          fillY = bottomY - (bottomY - liquidTopY) * cycle.fillProgress;
          activeStage = getActivePourStage(
            profile.pourStages,
            cycle.fillProgress
          );

          drawEmptyGlassMask(
            profile,
            w,
            h,
            fillY,
            cycle.veilAlpha,
            cycle.elapsed * 9.5,
            cycle.fillProgress,
            activeStage
          );

          for (let i = s.cubes.length - 1; i >= 0; i--) {
            const cube = s.cubes[i];
            if (!cube.spawned) {
              if (cycle.elapsed >= cube.delay) {
                cube.spawned = true;
              } else {
                continue;
              }
            }

            if (!cube.settled) {
              cube.vy += 1080 * scale * dt;
              cube.x += cube.vx * dt;
              cube.y += cube.vy * dt;
              cube.rot += cube.vrot * dt;

              const minX = left + cube.size * 0.55;
              const maxX = right - cube.size * 0.55;
              if (cube.x < minX) {
                cube.x = minX;
                cube.vx = Math.abs(cube.vx) * 0.45;
              } else if (cube.x > maxX) {
                cube.x = maxX;
                cube.vx = -Math.abs(cube.vx) * 0.45;
              }

              if (cube.y >= cube.targetFloorY) {
                cube.y = cube.targetFloorY;
                if (!cube.bounced) {
                  cube.bounced = true;
                  cube.vy = -cube.vy * 0.24;
                  cube.vx *= 0.4;
                  cube.vrot *= 0.4;
                  // Hanya picu recoil pada kubus pertama agar tidak berlebihan
                  if (i === 0) onImpactRef.current?.();
                } else {
                  cube.settled = true;
                  cube.vy = 0;
                  cube.vx = 0;
                  cube.vrot *= 0.15;
                }
              }
            } else {
              const floatY = fillY + cube.buoyancyOffset;
              if (floatY < cube.y) {
                cube.bobPhase += dt * 7;
                cube.y += (floatY - cube.y) * Math.min(1, dt * 8);
                cube.y += Math.sin(cube.bobPhase) * 0.35 * scale;
                cube.rot += Math.sin(cube.bobPhase * 0.6) * 0.015;
              }
              if (cycle.fillProgress > 0.62) {
                cube.alpha = Math.max(
                  0,
                  1 - (cycle.fillProgress - 0.62) / 0.34
                );
              }
            }

            drawCrystalCube(cube);
          }

          if (
            cycle.elapsed >= cycle.pourStart - 0.05 &&
            cycle.elapsed <= cycle.streamCutoffEnd
          ) {
            const enterT = Math.min(
              1,
              Math.max(0, (cycle.elapsed - (cycle.pourStart - 0.05)) / 0.14)
            );
            const cutoffT =
              cycle.elapsed > cycle.pourEnd - 0.04
                ? Math.min(
                    1,
                    (cycle.elapsed - (cycle.pourEnd - 0.04)) /
                      Math.max(
                        0.01,
                        cycle.streamCutoffEnd - (cycle.pourEnd - 0.04)
                      )
                  )
                : 0;

            const streamTop = -6 + cutoffT * (fillY + 8);
            const streamBottom = -6 + enterT * (fillY + 6);

            const isDrizzle =
              Boolean(profile.caramelFinish) && cycle.fillProgress >= 0.84;
            const streamX = isDrizzle
              ? cx + Math.sin(cycle.elapsed * 18) * halfW * 0.38
              : cx + Math.sin(cycle.elapsed * 5) * halfW * 0.06;
            const streamWidth =
              (isDrizzle ? 3.8 : 6.4) * scale * (1 - cutoffT * 0.45);

            drawPourStream(
              streamX,
              streamTop,
              streamBottom,
              streamWidth,
              activeStage,
              cycle.elapsed
            );

            const splashCadence = s.isMobile ? 0.115 : 0.085;
            if (
              enterT >= 0.92 &&
              cutoffT < 0.85 &&
              cycle.elapsed - cycle.lastSplashAt >= splashCadence
            ) {
              cycle.lastSplashAt = cycle.elapsed;
              spawnSplash(
                streamX,
                fillY,
                0.55 + cycle.fillProgress * 0.38,
                activeStage,
                false
              );

              s.garnishes.push({
                kind: 'bubble',
                x: streamX + (Math.random() - 0.5) * halfW * 0.9,
                y: fillY + (4 + Math.random() * 20) * scale,
                vx: (Math.random() - 0.5) * 8 * scale,
                vy: -(16 + Math.random() * 20) * scale,
                size: (1.2 + Math.random() * 1.6) * scale,
                rot: 0,
                vrot: 0,
                flip: 0,
                color: activeStage.foamColor,
                alpha: 0.65,
                life: 0,
                maxLife: 0.52 + Math.random() * 0.22,
              });
            }
          }

          if (!cycle.garnishSpawned && cycle.elapsed >= cycle.pourEnd - 0.12) {
            cycle.garnishSpawned = true;
            spawnSignatureGarnish(profile.signature, cx, liquidTopY, halfW);
          }

          if (!cycle.finalImpactFired && cycle.elapsed >= cycle.pourEnd) {
            cycle.finalImpactFired = true;
            spawnSplash(cx, liquidTopY, 0.9, activeStage, true);
          }
        } else if (cycle.mode === 'topping-pour' && cycle.toppingStyle) {
          const stage = cycle.toppingStyle;
          const enterT = Math.min(1, cycle.elapsed / 0.14);
          const cutoffT =
            cycle.elapsed > cycle.pourEnd
              ? Math.min(
                  1,
                  (cycle.elapsed - cycle.pourEnd) /
                    Math.max(0.01, cycle.streamCutoffEnd - cycle.pourEnd)
                )
              : 0;

          if (cycle.elapsed <= cycle.streamCutoffEnd) {
            const streamTop = -6 + cutoffT * (liquidTopY + 8);
            const streamBottom = -6 + enterT * (liquidTopY + 6);
            const streamX = cx + Math.sin(cycle.elapsed * 12) * halfW * 0.14;
            drawPourStream(
              streamX,
              streamTop,
              streamBottom,
              5.4 * scale * (1 - cutoffT * 0.45),
              stage,
              cycle.elapsed
            );

            const splashCadence = s.isMobile ? 0.11 : 0.08;
            if (
              enterT >= 0.9 &&
              cutoffT < 0.85 &&
              cycle.elapsed - cycle.lastSplashAt >= splashCadence
            ) {
              cycle.lastSplashAt = cycle.elapsed;
              spawnSplash(
                streamX,
                liquidTopY,
                0.82,
                stage,
                !cycle.finalImpactFired
              );
              cycle.finalImpactFired = true;
            }
          }

          if (!cycle.garnishSpawned && cycle.elapsed >= cycle.pourEnd * 0.65) {
            cycle.garnishSpawned = true;
            if (cycle.toppingGarnish) {
              spawnSignatureGarnish(cycle.toppingGarnish, cx, liquidTopY, halfW);
            }
          }
        }

        if (cycle.elapsed >= cycle.totalDuration) {
          s.cycle = null;
          s.cubes = [];
        }
      }

      for (let i = s.ripples.length - 1; i >= 0; i--) {
        const r = s.ripples[i];
        r.life += dt;
        if (r.life >= r.maxLife) {
          s.ripples.splice(i, 1);
          continue;
        }
        const t = r.life / r.maxLife;
        const easeOut = 1 - Math.pow(1 - t, 3);
        const rx = r.rx + (r.maxRx - r.rx) * easeOut;
        const ry = rx * 0.25;

        ctx.save();
        ctx.globalAlpha = (1 - t) * 0.82;
        ctx.strokeStyle = r.color;
        ctx.lineWidth = Math.max(0.8, 1.8 * (1 - t));
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      for (let i = s.crowns.length - 1; i >= 0; i--) {
        const c = s.crowns[i];
        c.life += dt;
        if (c.life >= c.maxLife) {
          s.crowns.splice(i, 1);
          continue;
        }
        const t = c.life / c.maxLife;
        const arch = Math.sin(t * Math.PI);
        const ch = c.height * arch;
        const cw = c.spread * (0.65 + t * 0.5);

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.angle);
        ctx.globalAlpha = (1 - t) * 0.72;
        ctx.fillStyle = c.color;
        ctx.beginPath();
        ctx.moveTo(-cw * 0.55, 0);
        ctx.quadraticCurveTo(-cw * 0.2, -ch * 1.05, 0, -ch);
        ctx.quadraticCurveTo(cw * 0.25, -ch * 0.9, cw * 0.55, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      for (let i = s.droplets.length - 1; i >= 0; i--) {
        const d = s.droplets[i];
        d.life += dt;
        if (d.life >= d.maxLife) {
          s.droplets.splice(i, 1);
          continue;
        }
        d.vy += d.gravity * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;

        const t = d.life / d.maxLife;
        const alpha = d.alpha * (1 - t * t);
        const speed = Math.hypot(d.vx, d.vy);
        const stretch = Math.min(2.05, 1 + speed / (240 * scale));
        const angle = Math.atan2(d.vy, d.vx);

        ctx.save();
        ctx.translate(d.x, d.y);
        ctx.rotate(angle);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          d.radius * stretch,
          d.radius * 0.82,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();

        if (!s.isMobile && d.radius > 1.5 * scale) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
          ctx.beginPath();
          ctx.arc(
            d.radius * 0.24,
            -d.radius * 0.22,
            d.radius * 0.26,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
        ctx.restore();
      }

      for (let i = s.garnishes.length - 1; i >= 0; i--) {
        const g = s.garnishes[i];
        g.life += dt;
        if (g.life >= g.maxLife) {
          s.garnishes.splice(i, 1);
          continue;
        }
        const t = g.life / g.maxLife;
        const fade = t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85;

        if (g.kind === 'sakura') {
          g.flip += dt * 4.2;
          g.rot += g.vrot * dt;
          if (!g.stopY || g.y < g.stopY) {
            g.x += (g.vx + Math.sin(g.flip * 1.4) * 14 * scale) * dt;
            g.y += g.vy * dt;
          }
          drawMiniSakuraPetal(g, g.alpha * fade);
        } else if (g.kind === 'matcha') {
          if (!g.stopY || g.y < g.stopY) {
            g.x += (g.vx + Math.sin(g.life * 7 + g.rot) * 9 * scale) * dt;
            g.y += g.vy * dt;
          }
          ctx.save();
          ctx.globalAlpha = g.alpha * fade;
          ctx.fillStyle = g.color;
          ctx.beginPath();
          ctx.arc(g.x, g.y, g.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (g.kind === 'caramel') {
          if (!g.stopY || g.y < g.stopY) {
            g.vy += 260 * scale * dt;
            g.x += g.vx * dt;
            g.y += g.vy * dt;
          }
          ctx.save();
          ctx.globalAlpha = g.alpha * fade;
          ctx.fillStyle = g.color;
          ctx.beginPath();
          ctx.ellipse(
            g.x,
            g.y,
            g.size * 0.72,
            g.size * 1.25,
            0,
            0,
            Math.PI * 2
          );
          ctx.fill();
          ctx.restore();
        } else if (g.kind === 'bubble') {
          g.x += (g.vx + Math.sin(g.life * 8) * 5 * scale) * dt;
          g.y += g.vy * dt;
          ctx.save();
          ctx.globalAlpha = g.alpha * fade;
          ctx.strokeStyle = g.color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(g.x, g.y, g.size, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        } else {
          // Kabut dingin ringan tanpa createRadialGradient per frame
          g.x += g.vx * dt;
          g.y += g.vy * dt;
          const r = g.size * (0.7 + t * 0.9);
          ctx.save();
          ctx.globalAlpha = g.alpha * fade;
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(g.x, g.y, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      const hasWork =
        s.cycle !== null ||
        s.cubes.length > 0 ||
        s.droplets.length > 0 ||
        s.ripples.length > 0 ||
        s.crowns.length > 0 ||
        s.garnishes.length > 0;

      if (hasWork) {
        s.rafId = requestAnimationFrame(tick);
      } else {
        s.rafId = 0;
      }
    };

    s.rafId = requestAnimationFrame(tick);
  }, [spawnSignatureGarnish, spawnSplash]);

  const startCraftCycle = useCallback(
    (kind: SplashEffectKind = 'default') => {
      const s = stateRef.current;
      if (s.reducedMotion || pausedRef.current) return;
      if (!syncCanvasSize()) return;

      const profile = profileRef.current;
      const w = s.width;
      const h = s.height;
      const scale = Math.max(0.75, w / 220);
      const left = w * profile.glassLeft;
      const right = w * profile.glassRight;
      const cx = (left + right) / 2;
      const halfW = (right - left) / 2;
      const bottomY = h * profile.bottomY;

      if (
        kind === 'extra-shot' ||
        kind === 'sakura-foam' ||
        kind === 'oat-milk'
      ) {
        const toppingMap: Record<
          'extra-shot' | 'sakura-foam' | 'oat-milk',
          { style: PourStageColor; garnish?: DrinkCraftProfile['signature'] }
        > = {
          'extra-shot': {
            style: {
              startAt: 0,
              streamCore: '#3B180A',
              streamEdge: '#8A441D',
              streamHighlight: 'rgba(242, 206, 158, 0.85)',
              dropletColors: ['#3B1C0E', '#6B3318', '#A55A2A', '#E8C594'],
              foamColor: 'rgba(232, 197, 148, 0.9)',
              rippleColor: 'rgba(244, 218, 178, 0.86)',
            },
            garnish: 'crema',
          },
          'sakura-foam': {
            style: {
              startAt: 0,
              streamCore: '#FAD8E3',
              streamEdge: '#E89AB2',
              streamHighlight: 'rgba(255, 255, 255, 0.94)',
              dropletColors: ['#CE6382', '#E88FA9', '#F7C2D1', '#FFF0F5'],
              foamColor: 'rgba(252, 224, 234, 0.94)',
              rippleColor: 'rgba(255, 240, 246, 0.9)',
            },
            garnish: 'sakura',
          },
          'oat-milk': {
            style: {
              startAt: 0,
              streamCore: '#F6EDE0',
              streamEdge: '#DFCCB3',
              streamHighlight: 'rgba(255, 255, 255, 0.94)',
              dropletColors: ['#EFE3D1', '#F7EFE2', '#DFCBB2', '#FFFFFF'],
              foamColor: 'rgba(250, 244, 234, 0.94)',
              rippleColor: 'rgba(255, 252, 246, 0.9)',
            },
          },
        };

        const picked = toppingMap[kind];
        s.cycle = {
          mode: 'topping-pour',
          elapsed: 0,
          pourStart: 0,
          pourEnd: 0.44,
          streamCutoffEnd: 0.6,
          totalDuration: 0.72,
          fillProgress: 1,
          veilAlpha: 0,
          fastFinish: false,
          lastSplashAt: -1,
          garnishSpawned: false,
          finalImpactFired: false,
          iceCount: 0,
          toppingStyle: picked.style,
          toppingGarnish: picked.garnish,
        };
        ensureLoop();
        return;
      }

      const iceCount =
        kind === 'no-ice'
          ? 0
          : kind === 'ice-light'
            ? 2
            : kind === 'ice-double'
              ? s.isMobile
                ? 4
                : 5
              : s.isMobile
                ? 3
                : 4;

      const pourStart = iceCount === 0 ? 0.16 : 0.4;
      const pourEnd = pourStart + 1.16;
      const streamCutoffEnd = pourEnd + 0.14;
      const totalDuration = pourEnd + 0.32;

      s.cubes = [];
      for (let i = 0; i < iceCount; i++) {
        const size = (15 + Math.random() * 4) * scale;
        const lane =
          iceCount <= 2
            ? i === 0
              ? -0.25
              : 0.25
            : (i % 2 === 0 ? -1 : 1) * (0.2 + Math.random() * 0.26);
        const stackRow = Math.floor(i / 2);

        s.cubes.push({
          x: cx + lane * halfW,
          y: -14 * scale,
          vx: (Math.random() - 0.5) * 18 * scale,
          vy: (65 + Math.random() * 35) * scale,
          size,
          rot: (Math.random() - 0.5) * 1.2,
          vrot: (Math.random() - 0.5) * 5.2,
          targetFloorY:
            bottomY - (10 + stackRow * 14 + Math.random() * 5) * scale,
          settled: false,
          bounced: false,
          buoyancyOffset: (4 + stackRow * 13 + Math.random() * 5) * scale,
          bobPhase: Math.random() * Math.PI * 2,
          alpha: 1,
          delay: 0.04 + i * 0.085,
          spawned: false,
        });
      }

      s.cycle = {
        mode: 'full-craft',
        elapsed: 0,
        pourStart,
        pourEnd,
        streamCutoffEnd,
        totalDuration,
        fillProgress: 0,
        veilAlpha: 0,
        fastFinish: false,
        lastSplashAt: -1,
        garnishSpawned: false,
        finalImpactFired: false,
        iceCount,
      };

      ensureLoop();
    },
    [ensureLoop, syncCanvasSize]
  );

  useEffect(() => {
    stateRef.current.reducedMotion = prefersReducedMotion();
    stateRef.current.isMobile = isCoarsePointerDevice();
  }, []);

  useEffect(() => {
    if (paused) {
      stopAndClear();
    }
  }, [paused, stopAndClear]);

  useEffect(() => {
    const wasActive = wasActiveRef.current;
    wasActiveRef.current = active;

    if (!active || paused) {
      if (wasActive && stateRef.current.cycle) {
        stateRef.current.cycle.fastFinish = true;
      }
      return;
    }

    startCraftCycle(hoverKind);
    const intervalId = window.setInterval(() => {
      if (!stateRef.current.cycle && !pausedRef.current) {
        startCraftCycle(hoverKind);
      }
    }, repeatIntervalMs);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [active, paused, hoverKind, repeatIntervalMs, startCraftCycle]);

  useEffect(() => {
    if (burstNonce > 0 && !paused) {
      startCraftCycle(burstKind);
    }
  }, [burstNonce, burstKind, paused, startCraftCycle]);

  useEffect(() => {
    return () => {
      stopAndClear();
    };
  }, [stopAndClear]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-20 w-full h-full"
      aria-hidden="true"
    />
  );
};
