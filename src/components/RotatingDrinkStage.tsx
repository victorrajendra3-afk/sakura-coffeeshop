import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Plus,
} from 'lucide-react';
import { DrinkItem, formatRupiah } from '../data/menuData';
import {
  isCoarsePointerDevice,
  prefersReducedMotion,
  triggerGlassRecoil,
} from '../utils/motion';
import { DrinkSplashOverlay } from './DrinkSplashOverlay';
import { WaBrandSeal } from './JapaneseMotifs';

interface RotatingDrinkStageProps {
  drinks: DrinkItem[];
  paused?: boolean;
  /** Mode ringkas untuk layar poster HP agar gelas tidak kepotong vertikal maupun horizontal */
  compact?: boolean;
  onOrder: (drink: DrinkItem) => void;
}

export const RotatingDrinkStage: React.FC<RotatingDrinkStageProps> = ({
  drinks,
  paused = false,
  compact = false,
  onOrder,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [spotlightIndex, setSpotlightIndex] = useState<number | null>(0);
  const [hoveredDrinkId, setHoveredDrinkId] = useState<string | null>(null);
  const [snapBurst, setSnapBurst] = useState<{
    drinkId: string;
    nonce: number;
  }>({ drinkId: '', nonce: 0 });
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const recoilRefs = useRef<(HTMLDivElement | null)[]>([]);
  const snapTimerRef = useRef<number | null>(null);
  const stageWidthRef = useRef<number>(compact ? 340 : 480);
  const angleRef = useRef(0);
  const targetAngleRef = useRef<number | null>(null);
  const isPlayingRef = useRef(true);
  const isHoveredRef = useRef(false);
  const isPausedRef = useRef(paused);
  const isVisibleRef = useRef(true);
  const rafIdRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const dragRef = useRef<{
    dragging: boolean;
    startX: number;
    startAngle: number;
  }>({ dragging: false, startX: 0, startAngle: 0 });

  const count = drinks.length;
  const step = count > 0 ? (Math.PI * 2) / count : 0;

  isPausedRef.current = paused;
  isVisibleRef.current = isVisible;

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    setIsMobile(isCoarsePointerDevice());
    if (prefersReducedMotion()) {
      setIsPlaying(false);
      isPlayingRef.current = false;
    }
  }, []);

  // Jeda otomatis saat Hero sudah di-scroll keluar layar agar GPU hemat di HP
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsVisible(entry ? entry.isIntersecting : true);
      },
      { threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Perbarui posisi orbital murni lewat transform & opacity dengan radius adaptif sesuai lebar layar
  const applyOrbitLayout = useCallback(
    (currentAngle: number) => {
      if (count === 0) return;

      const stageW = stageRef.current?.clientWidth || stageWidthRef.current;
      stageWidthRef.current = stageW;

      const maxRadiusX = compact ? 112 : 152;
      const radiusX = Math.min(maxRadiusX, Math.max(82, stageW * 0.285));
      const radiusY = compact ? 18 : 26;
      const centerOffsetY = compact ? -10 : -18;

      let bestIdx = 0;
      let bestCos = -2;
      let bestDepth = 0;

      for (let i = 0; i < count; i++) {
        const itemAngle = currentAngle - i * step;
        const sinA = Math.sin(itemAngle);
        const cosA = Math.cos(itemAngle);
        const depth = (cosA + 1) / 2;

        if (cosA > bestCos) {
          bestCos = cosA;
          bestIdx = i;
          bestDepth = depth;
        }

        const el = cardRefs.current[i];
        if (el) {
          const translateX = sinA * radiusX;
          const translateY = cosA * radiusY + centerOffsetY;
          const scale = (compact ? 0.58 : 0.56) + depth * (compact ? 0.42 : 0.46);
          const zIndex = Math.round(depth * 30) + 5;
          const opacity = 0.52 + depth * 0.48;

          el.style.transform = `translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
          el.style.zIndex = String(zIndex);
          el.style.opacity = opacity.toFixed(3);
        }
      }

      const nextSpotlight = bestDepth > 0.82 ? bestIdx : null;
      setActiveIndex((prev) => (prev === bestIdx ? prev : bestIdx));
      setSpotlightIndex((prev) =>
        prev === nextSpotlight ? prev : nextSpotlight
      );
    },
    [compact, count, step]
  );

  useEffect(() => {
    const onResize = () => applyOrbitLayout(angleRef.current);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [applyOrbitLayout]);

  const shouldAnimate = useCallback(() => {
    if (isPausedRef.current || !isVisibleRef.current) return false;
    if (dragRef.current.dragging) return false;
    if (targetAngleRef.current !== null) return true;
    return isPlayingRef.current && !isHoveredRef.current;
  }, []);

  const startLoop = useCallback(() => {
    if (rafIdRef.current !== 0 || !shouldAnimate()) return;
    lastTimeRef.current = performance.now();

    const tick = (now: number) => {
      if (isPausedRef.current || !isVisibleRef.current || document.hidden) {
        rafIdRef.current = 0;
        return;
      }

      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = now;

      let moved = false;

      if (targetAngleRef.current !== null && !dragRef.current.dragging) {
        const diff = targetAngleRef.current - angleRef.current;
        if (Math.abs(diff) < 0.004) {
          angleRef.current = targetAngleRef.current;
          targetAngleRef.current = null;
        } else {
          angleRef.current += diff * Math.min(1, dt * 7.5);
        }
        moved = true;
      } else if (
        isPlayingRef.current &&
        !isHoveredRef.current &&
        !dragRef.current.dragging
      ) {
        angleRef.current += dt * 0.36;
        moved = true;
      }

      if (moved) {
        applyOrbitLayout(angleRef.current);
      }

      if (shouldAnimate()) {
        rafIdRef.current = requestAnimationFrame(tick);
      } else {
        rafIdRef.current = 0;
      }
    };

    rafIdRef.current = requestAnimationFrame(tick);
  }, [applyOrbitLayout, shouldAnimate]);

  useLayoutEffect(() => {
    applyOrbitLayout(angleRef.current);
  }, [applyOrbitLayout]);

  useEffect(() => {
    if (!paused && isVisible && isPlaying) {
      startLoop();
    } else if ((paused || !isVisible) && rafIdRef.current !== 0) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = 0;
    }

    return () => {
      if (rafIdRef.current !== 0) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
    };
  }, [isPlaying, paused, isVisible, startLoop]);

  useEffect(() => {
    return () => {
      if (snapTimerRef.current !== null) {
        window.clearTimeout(snapTimerRef.current);
      }
    };
  }, []);

  const handleGlassImpact = useCallback((index: number) => {
    triggerGlassRecoil(recoilRefs.current[index]);
  }, []);

  const snapToDrink = (index: number) => {
    const current = angleRef.current;
    const desiredMod = index * step;
    const currentMod =
      ((current % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    let delta = desiredMod - currentMod;
    if (delta > Math.PI) delta -= Math.PI * 2;
    if (delta < -Math.PI) delta += Math.PI * 2;
    targetAngleRef.current = current + delta;
    startLoop();

    const targetDrink = drinks[index];
    if (targetDrink) {
      if (snapTimerRef.current !== null) {
        window.clearTimeout(snapTimerRef.current);
      }
      const alreadyFront = Math.abs(delta) < 0.25;
      snapTimerRef.current = window.setTimeout(
        () => {
          setSnapBurst((prev) => ({
            drinkId: targetDrink.id,
            nonce: prev.nonce + 1,
          }));
        },
        alreadyFront ? 40 : 280
      );
    }
  };

  const stepDrink = (direction: 1 | -1) => {
    const nextIdx = (activeIndex + direction + count) % count;
    snapToDrink(nextIdx);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    targetAngleRef.current = null;
    dragRef.current = {
      dragging: true,
      startX: e.clientX,
      startAngle: angleRef.current,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.dragging) return;
    const dx = e.clientX - dragRef.current.startX;
    angleRef.current = dragRef.current.startAngle + dx * 0.009;
    applyOrbitLayout(angleRef.current);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.dragging) return;
    dragRef.current.dragging = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // abaikan jika pointer capture sudah dilepas
    }
    startLoop();
  };

  const activeDrink = drinks[activeIndex] ?? drinks[0];
  if (!activeDrink) return null;

  const animationsLive = !paused && isVisible;

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center select-none"
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return;
        isHoveredRef.current = true;
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse') return;
        isHoveredRef.current = false;
        startLoop();
      }}
    >
      {/* Interactive 3D Orbital Drink Turntable */}
      <div
        ref={stageRef}
        className={`relative w-full max-w-[540px] flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y ${
          compact ? 'h-[240px]' : 'h-[340px] sm:h-[385px]'
        }`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        aria-label="Etalase minuman berputar Sakura Coffee, geser atau klik untuk memilih minuman"
      >
        {/* Japanese Wooden Pedestal & Rotating Orbital Ring */}
        <div
          className={`absolute left-1/2 -translate-x-1/2 pointer-events-none ${
            compact
              ? 'bottom-3 w-[250px] h-[74px]'
              : 'bottom-6 w-[310px] sm:w-[400px] h-[94px]'
          }`}
          aria-hidden="true"
        >
          {/* Ambient warm glow (hanya di layar medium+ agar GPU HP tetap ringan) */}
          <div
            className="hidden md:block absolute inset-x-4 bottom-2 h-16 rounded-full blur-2xl opacity-40 transition-colors duration-500"
            style={{ backgroundColor: activeDrink.accentColor }}
          />
          {/* Subtle rotating geometric ring */}
          <div className="absolute inset-0 flex items-center justify-center [transform:rotateX(74deg)]">
            <div
              className={`rounded-full border border-dashed border-[#B89A82]/55 ${
                compact
                  ? 'w-[240px] h-[240px]'
                  : 'w-[300px] sm:w-[376px] h-[300px] sm:h-[376px]'
              } ${animationsLive ? 'animate-orbit-ring' : ''}`}
            />
          </div>
          {/* Hinoki wood & stone tray surface */}
          <div
            className={`absolute rounded-[100%] bg-gradient-to-b from-[#E5D3C0] via-[#CEB399] to-[#9E7E63] shadow-[0_12px_24px_rgba(42,29,23,0.18)] border border-[#F5ECE2]/80 ${
              compact ? 'inset-x-8 bottom-2 h-9' : 'inset-x-10 bottom-3 h-11'
            }`}
          />
          <div
            className={`absolute rounded-[100%] bg-gradient-to-b from-[#F4EAE0] to-[#DFCCB8] opacity-90 ${
              compact ? 'inset-x-11 bottom-3.5 h-5.5' : 'inset-x-14 bottom-5 h-7'
            }`}
          />
        </div>

        {/* Orbiting Drink Medallions */}
        {drinks.map((drink, index) => {
          const isFront = spotlightIndex === index;
          const enableDesktop3DFx = isFront && animationsLive && !isMobile;

          return (
            <button
              key={drink.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              type="button"
              onClick={() => snapToDrink(index)}
              onPointerEnter={(e) => {
                if (e.pointerType !== 'mouse') return;
                setHoveredDrinkId(drink.id);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType !== 'mouse') return;
                setHoveredDrinkId((prev) => (prev === drink.id ? null : prev));
              }}
              aria-label={`Putar ke ${drink.name}`}
              className={`absolute top-1/2 left-1/2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B33] rounded-full group cursor-pointer ${
                compact
                  ? '-ml-[84px] -mt-[86px] w-[168px]'
                  : '-ml-[108px] -mt-[114px] w-[216px] sm:w-[228px] sm:-ml-[114px]'
              }`}
            >
              <div
                className={`relative rounded-full bg-gradient-to-b from-[#FFFDF9] to-[#EFE4D7] shadow-[0_14px_30px_rgba(42,29,23,0.18)] md:shadow-[0_22px_45px_rgba(42,29,23,0.22)] border ${
                  compact ? 'p-1.5' : 'p-2'
                } ${
                  isFront && animationsLive
                    ? 'border-[#D9B89C] animate-gentle-float'
                    : 'border-[#E7D9C9]'
                }`}
              >
                <div
                  className={`relative aspect-square w-full rounded-full overflow-hidden bg-[#F6EFE7] ${
                    enableDesktop3DFx ? 'animate-cup-sway' : ''
                  }`}
                >
                  <div
                    ref={(el) => {
                      recoilRefs.current[index] = el;
                    }}
                    className="w-full h-full"
                  >
                    {!imageErrors[drink.id] ? (
                      <img
                        src={drink.image}
                        alt={drink.name}
                        decoding="async"
                        draggable={false}
                        onError={() =>
                          setImageErrors((prev) => ({
                            ...prev,
                            [drink.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover object-center scale-[1.06] md:group-hover:scale-[1.11] transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-[#F3ECE3] text-[#4A362C] p-4">
                        <WaBrandSeal size={44} />
                        <span className="mt-2 font-serif text-sm font-semibold">
                          {drink.name}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Interactive barista pouring & splash on spotlight cup */}
                  {isFront && (
                    <DrinkSplashOverlay
                      drinkId={drink.id}
                      active={hoveredDrinkId === drink.id}
                      paused={!animationsLive}
                      burstNonce={
                        snapBurst.drinkId === drink.id ? snapBurst.nonce : 0
                      }
                      repeatIntervalMs={4500}
                      onImpact={() => handleGlassImpact(index)}
                    />
                  )}

                  {/* Specular glass light sweep (desktop only agar tidak bentrok dengan kanvas di HP) */}
                  {enableDesktop3DFx && (
                    <div
                      className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-glass-sheen"
                      aria-hidden="true"
                    />
                  )}
                </div>

                {/* Subtle Sakura Coffee seal emblem at bottom rim of spotlight cup */}
                {isFront && (
                  <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-[#2A1D17] text-[#FAF6F1] px-3 py-1 rounded-full shadow-md">
                    <span className="font-serif text-xs font-semibold">和</span>
                    <span className="text-[11px] font-medium tracking-wide whitespace-nowrap">
                      {drink.japaneseName}
                    </span>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Spotlight Drink Details & Turntable Controls */}
      <div
        className={`w-full max-w-[490px] rounded-2xl bg-[#FFFDF9]/96 md:bg-[#FFFDF9]/92 md:backdrop-blur-md border border-[#E6D9CB] shadow-[0_14px_34px_rgba(42,29,23,0.08)] ${
          compact ? 'mt-1 px-4 py-3' : 'mt-1 px-5 py-4'
        }`}
      >
        <div
          className={`flex gap-3 ${
            compact
              ? 'items-center justify-between'
              : 'flex-col sm:flex-row sm:items-center sm:justify-between'
          }`}
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#7D6354]">
              <span>{activeDrink.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums font-semibold text-[#B83B33]">
                {formatRupiah(activeDrink.price)}
              </span>
            </div>
            <h2
              className={`font-serif font-bold text-[#2A1D17] truncate mt-0.5 ${
                compact ? 'text-lg' : 'text-xl'
              }`}
            >
              {activeDrink.name}
            </h2>
            {!compact && (
              <p className="text-xs text-[#5E4A3E] line-clamp-1 mt-0.5">
                {activeDrink.shortNote}
              </p>
            )}
          </div>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onOrder(activeDrink)}
              className={`inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#FAF6F1] bg-[#2A1D17] hover:bg-[#3F2C23] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                compact ? 'px-3.5 py-2' : 'w-full sm:w-auto px-4 py-2.5'
              }`}
              aria-label={`Pesan dan atur ${activeDrink.name}`}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Pesan</span>
            </button>
          </div>
        </div>

        {/* Turntable Navigation Strip */}
        <div
          className={`border-t border-[#EFE5DA] flex items-center justify-between gap-2 ${
            compact ? 'mt-2.5 pt-2.5' : 'mt-3 pt-3'
          }`}
        >
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {drinks.map((drink, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={drink.id}
                  type="button"
                  onClick={() => snapToDrink(idx)}
                  className={`px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#2A1D17] text-[#FAF6F1] font-medium'
                      : 'text-[#6A5346] hover:bg-[#F3ECE3] hover:text-[#2A1D17]'
                  }`}
                >
                  {drink.name.split(' ')[0]}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => stepDrink(-1)}
              className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#4A362C] hover:bg-[#F3ECE3] transition-colors cursor-pointer"
              aria-label="Minuman sebelumnya"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#4A362C] hover:bg-[#F3ECE3] transition-colors cursor-pointer"
              aria-label={
                isPlaying ? 'Jeda putaran minuman' : 'Putar minuman otomatis'
              }
              title={isPlaying ? 'Jeda putaran' : 'Putar otomatis'}
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => stepDrink(1)}
              className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#4A362C] hover:bg-[#F3ECE3] transition-colors cursor-pointer"
              aria-label="Minuman berikutnya"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
