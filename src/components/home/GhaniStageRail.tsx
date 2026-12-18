"use client";

import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";

export interface GhaniStageItem {
  step: string;
  roman: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

interface GhaniStageRailProps {
  stages: readonly GhaniStageItem[];
}

export function GhaniStageRail({ stages }: GhaniStageRailProps) {
  const [state, setState] = useState({
    activeIndex: 0,
    prevIndex: 0,
    tick: 0,
  });
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const current = stages[state.activeIndex] ?? stages[0];

  const selectStage = useCallback((nextIndex: number) => {
    setState((prev) => {
      if (prev.activeIndex === nextIndex) return prev;
      return {
        activeIndex: nextIndex,
        prevIndex: prev.activeIndex,
        tick: prev.tick + 1,
      };
    });
  }, []);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      let nextIndex: number | null = null;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        nextIndex = (index + 1) % stages.length;
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        nextIndex = (index - 1 + stages.length) % stages.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = stages.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        selectStage(nextIndex);
        tabRefs.current[nextIndex]?.focus();
      }
    },
    [selectStage, stages.length]
  );

  const revealClass =
    state.tick === 0
      ? ""
      : state.tick % 2 === 1
        ? "animate-ghani-reveal-a"
        : "animate-ghani-reveal-b";

  return (
    <div className="relative w-full min-h-[540px] lg:h-[620px] bg-forest-deep text-ivory overflow-hidden">
      {/* Layered preloaded stage photographs with bottom-to-top clip-path reveal */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {stages.map((stage, idx) => {
          const isActive = idx === state.activeIndex;
          const isPrev = idx === state.prevIndex && state.tick > 0 && !isActive;

          let layerClass = "z-0 opacity-0 pointer-events-none";
          if (isActive) {
            layerClass = `z-20 opacity-100 ${revealClass}`;
          } else if (isPrev) {
            layerClass = "z-10 opacity-100";
          }

          return (
            <div
              key={stage.step}
              className={`absolute inset-0 overflow-hidden ${layerClass}`}
            >
              <Image
                src={stage.image}
                alt={isActive ? stage.alt : ""}
                fill
                loading="eager"
                quality={90}
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          );
        })}

        {/* Directional darkroom scrim for legibility across all viewports */}
        <div className="relative z-30 h-full w-full bg-[linear-gradient(180deg,rgba(9,23,16,0.86)_0%,rgba(9,23,16,0.42)_48%,rgba(9,23,16,0.92)_100%)] lg:bg-[linear-gradient(90deg,rgba(9,23,16,0.9)_0%,rgba(9,23,16,0.42)_52%,rgba(9,23,16,0.82)_100%),linear-gradient(180deg,rgba(9,23,16,0.28)_0%,rgba(9,23,16,0.86)_100%)]" />
      </div>

      {/* Content Container */}
      <div className="relative z-40 mx-auto max-w-[1380px] h-full min-h-[540px] lg:min-h-0 px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14 flex flex-col justify-between lg:grid lg:grid-cols-12 lg:items-end gap-10">
        {/* Left: Minimal Roman Numeral Stage Navigation */}
        <div
          role="tablist"
          aria-label="Cold-press production stages"
          className="lg:col-span-6 lg:self-center flex flex-col gap-3 sm:gap-4"
        >
          {stages.map((item, idx) => {
            const isActive = idx === state.activeIndex;
            return (
              <button
                key={item.step}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`ghani-stage-tab-${item.step}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`ghani-stage-panel-${item.step}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectStage(idx)}
                onMouseEnter={() => selectStage(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`group text-left flex items-center gap-3.5 sm:gap-4 py-1 transition-colors duration-300 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne focus-visible:ring-offset-4 focus-visible:ring-offset-forest-deep ${
                  isActive
                    ? "text-ivory"
                    : "text-ivory/50 hover:text-ivory/85"
                }`}
              >
                <span
                  className={`font-serif text-base sm:text-lg min-w-[28px] transition-colors duration-300 motion-reduce:transition-none ${
                    isActive
                      ? "text-gold-champagne"
                      : "text-ivory/45 group-hover:text-gold-champagne/80"
                  }`}
                >
                  {item.roman}.
                </span>
                <span
                  aria-hidden="true"
                  className={`h-px transition-[width,background-color] duration-300 motion-reduce:transition-none ${
                    isActive
                      ? "w-10 bg-gold-champagne"
                      : "w-4 bg-ivory/25 group-hover:bg-gold-champagne/65"
                  }`}
                />
                <span className="font-serif text-xl sm:text-2xl lg:text-[1.85rem] font-normal leading-snug">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Active Stage Narrative */}
        <div
          id={`ghani-stage-panel-${current.step}`}
          role="tabpanel"
          aria-labelledby={`ghani-stage-tab-${current.step}`}
          className="lg:col-span-6 lg:justify-self-end max-w-[440px] border-l border-gold-champagne/40 pl-5 sm:pl-6"
        >
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-gold-champagne mb-2">
            Stage {current.roman} of IV
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl lg:text-[2.35rem] font-medium leading-[1.12] text-ivory mb-3">
            {current.title}
          </h3>
          <p className="text-sm leading-[1.7] text-ivory/85">
            {current.description}
          </p>
        </div>
      </div>
    </div>
  );
}
