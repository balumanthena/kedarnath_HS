import Image from "next/image";

function FlyingBird({
  className = "",
  delay = "0s",
}: {
  className?: string;
  delay?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 24"
      fill="currentColor"
      className={`h-3.5 w-7 sm:h-4 sm:w-8 text-[#3A3528] animate-bird-bob ${className}`}
      style={{ animationDelay: delay }}
      aria-hidden="true"
    >
      {/* Upstroke / Soaring Silhouette */}
      <g className="animate-bird-wing-up" style={{ animationDelay: delay }}>
        <path d="M22 14 C17 9, 10 3, 2 2 C7 6, 13 11, 19 15 L15 18 L21 16.5 L26 16 L32 14.5 C28 13.5, 25 13.5, 22 14 Z" />
        <path d="M23 13.5 C27 8, 34 3, 44 1 C38 5.5, 32 10.5, 25 14.5 Z" />
        <path d="M25 14.5 C28 14, 31 14, 33 14.8 C31 15.5, 28 15.6, 25 15.2 Z" />
      </g>

      {/* Downstroke Silhouette */}
      <g className="animate-bird-wing-down" style={{ animationDelay: delay }}>
        <path d="M22 11 C16 12, 9 15, 3 20 C9 17.5, 15 14.5, 20 13.5 L15 16.5 L21 15 L26 14.5 L32 13 C28 12, 25 11.5, 22 11 Z" />
        <path d="M24 11.5 C29 13, 36 16, 43 21 C36 18, 30 15, 24 13.5 Z" />
        <path d="M25 12.5 C28 12, 31 12.2, 33 13 C31 13.7, 28 13.8, 25 13.4 Z" />
      </g>
    </svg>
  );
}

export function FooterLandscape() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full aspect-[3/1] min-h-[140px] max-h-[380px] overflow-hidden bg-ivory-warm"
    >
      {/* Karimnagar Sunset Landmarks Illustration */}
      <Image
        src="/images/karimnagar-landmarks-sunset.webp"
        alt=""
        fill
        loading="eager"
        sizes="100vw"
        className="object-cover object-center select-none pointer-events-none"
      />

      {/* Subtle Golden Sun Shimmer */}
      <div
        className="pointer-events-none absolute left-[21%] top-[24%] h-24 w-24 sm:h-36 sm:w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-champagne/30 blur-2xl animate-sun-shimmer"
      />

      {/* Live Spillway Waterfall Flow & Splash Mist */}
      <div
        className="pointer-events-none absolute left-[5.5%] top-[53%] w-[19.5%] h-[17%] overflow-hidden"
        style={{
          clipPath: "polygon(0% 0%, 100% 24%, 100% 100%, 0% 100%)",
        }}
      >
        <div
          className="animate-waterfall-flow absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0%, rgba(255,250,240,0.45) 4%, transparent 9%)",
          }}
        />
        <div
          className="animate-waterfall-mist absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-[#FFF8EB]/55 via-[#FFF8EB]/20 to-transparent blur-[2px]"
        />
      </div>

      {/* Live Reservoir Water Ripples & Sun Reflection */}
      <div
        className="pointer-events-none absolute left-0 bottom-0 w-[55%] h-[33%] overflow-hidden"
        style={{
          clipPath: "polygon(0% 4%, 48% 2%, 96% 24%, 82% 58%, 62% 100%, 0% 100%)",
          maskImage:
            "linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.85) 70%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.85) 70%, transparent 100%)",
        }}
      >
        {/* Shimmering Golden Sun Reflection Column */}
        <div
          className="animate-water-sun absolute left-[35%] top-[4%] w-[13%] h-[88%]"
          style={{
            background:
              "repeating-linear-gradient(180deg, rgba(255,224,150,0.48) 0px, rgba(255,224,150,0.48) 2px, transparent 2px, transparent 7px)",
            filter: "blur(0.6px)",
          }}
        />

        {/* Undulating Water Ripple Layer A */}
        <svg
          viewBox="0 0 600 120"
          preserveAspectRatio="none"
          className="animate-water-ripple-a absolute inset-0 h-full w-full"
        >
          <g stroke="#FFF7E6" strokeOpacity="0.32" strokeWidth="1.3" strokeLinecap="round" fill="none">
            <path d="M18 22 Q55 19 95 22 T175 21" />
            <path d="M210 34 Q255 31 305 34 T395 33" />
            <path d="M40 52 Q95 49 155 52 T265 51" />
            <path d="M280 68 Q335 65 390 68 T480 67" />
            <path d="M75 88 Q140 85 210 88 T330 87" />
          </g>
        </svg>

        {/* Undulating Water Ripple Layer B */}
        <svg
          viewBox="0 0 600 120"
          preserveAspectRatio="none"
          className="animate-water-ripple-b absolute inset-0 h-full w-full"
        >
          <g stroke="#B8D4D2" strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round" fill="none">
            <path d="M110 28 Q160 31 215 28 T315 29" />
            <path d="M15 44 Q65 47 120 44 T225 45" />
            <path d="M185 60 Q245 63 310 60 T425 61" />
            <path d="M55 78 Q120 81 185 78 T305 79" />
            <path d="M235 96 Q295 99 355 96 T450 97" />
          </g>
        </svg>
      </div>

      {/* Live Drifting Clouds */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[48%] overflow-hidden">
        <div
          className="animate-cloud-slow absolute top-[14%] left-0 w-44 sm:w-72 opacity-55"
          style={{ animationDelay: "-12s" }}
        >
          <svg viewBox="0 0 240 60" fill="none" className="w-full h-auto">
            <path
              d="M20 46 C34 46, 44 34, 62 34 C74 20, 102 18, 118 30 C134 22, 158 26, 170 36 C188 34, 206 38, 220 46 Z"
              fill="#FFF5E4"
              fillOpacity="0.65"
            />
          </svg>
        </div>

        <div
          className="animate-cloud-medium absolute top-[26%] left-0 w-36 sm:w-60 opacity-45"
          style={{ animationDelay: "-29s" }}
        >
          <svg viewBox="0 0 220 52" fill="none" className="w-full h-auto">
            <path
              d="M16 40 C32 40, 44 28, 66 29 C82 16, 112 16, 128 28 C148 24, 174 30, 198 40 Z"
              fill="#FCEBD1"
              fillOpacity="0.6"
            />
          </svg>
        </div>

        <div
          className="animate-cloud-slow absolute top-[8%] left-0 w-52 sm:w-80 opacity-40"
          style={{ animationDelay: "-48s" }}
        >
          <svg viewBox="0 0 260 58" fill="none" className="w-full h-auto">
            <path
              d="M22 44 C46 44, 64 28, 92 30 C112 16, 146 18, 166 32 C188 28, 214 34, 238 44 Z"
              fill="#FFF6E8"
              fillOpacity="0.55"
            />
          </svg>
        </div>
      </div>

      {/* Live Flying Birds */}
      <div className="pointer-events-none absolute inset-x-0 top-[10%] h-[38%] overflow-hidden">
        <div
          className="animate-bird-a absolute top-[20%] left-0 flex items-center gap-3.5"
          style={{ animationDelay: "-5s" }}
        >
          <FlyingBird delay="0s" />
          <FlyingBird className="mt-3 scale-90 opacity-90" delay="0.28s" />
          <FlyingBird className="-mt-2 scale-75 opacity-75" delay="0.52s" />
          <FlyingBird className="mt-1.5 scale-[0.68] text-[#5B5240] opacity-70" delay="0.14s" />
        </div>

        <div
          className="animate-bird-b absolute top-[40%] left-0 flex items-center gap-3"
          style={{ animationDelay: "-19s" }}
        >
          <FlyingBird className="scale-95 text-[#4A4333]" delay="0.1s" />
          <FlyingBird className="mt-2.5 scale-75 text-[#5B5240] opacity-80" delay="0.42s" />
          <FlyingBird className="-mt-1 scale-[0.65] text-[#6A604D] opacity-65" delay="0.65s" />
        </div>
      </div>

      {/* Seamless Top & Bottom Edge Transitions */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-8 sm:h-10 bg-gradient-to-b from-ivory-warm to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 sm:h-14 bg-gradient-to-t from-forest-deep via-forest-deep/55 to-transparent" />
    </div>
  );
}
