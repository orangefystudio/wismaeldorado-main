import { cn } from "@/lib/utils";

interface EmblemProps {
  className?: string;
  withBadge?: boolean;
}

/**
 * Vector emblem of Wisma Eldorado: arched window frame, stylized "E", and rising sun.
 */
export const WismaEmblem = ({ className, withBadge = false }: EmblemProps) => {
  return (
    <svg
      viewBox={withBadge ? "0 0 120 120" : "0 0 84 96"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("flex-shrink-0", className)}
      aria-hidden="true"
    >
      {withBadge && (
        <rect x="2" y="2" width="116" height="116" rx="26" fill="#0B1B2E" />
      )}
      <g
        transform={withBadge ? "translate(22, 14) scale(0.9)" : undefined}
        stroke="#C59B33"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Outer Arch Frame */}
        <path d="M8 90V44C8 22 23 6 42 6C61 6 76 22 76 44V90H8Z" />
        {/* Inner Arch */}
        <path d="M16 83V45C16 27 27 14 42 14C57 14 68 27 68 45V83H16Z" />
        {/* Innermost Arch */}
        <path d="M24 46C24 32 32 22 42 22C52 22 60 32 60 46" />
        {/* Arch Crossbars */}
        <line x1="42" y1="6" x2="42" y2="22" />
        <line x1="8" y1="45" x2="24" y2="45" />
        <line x1="60" y1="45" x2="76" y2="45" />

        {/* Stylized E */}
        <path
          d="M50 32C46 28 33 28 31 40C29 52 43 56 51 50"
          strokeWidth="3.6"
        />
        <line x1="31" y1="41" x2="48" y2="41" strokeWidth="3.4" />

        {/* Sunburst Rays */}
        <line x1="42" y1="67" x2="42" y2="54" strokeWidth="2.4" />
        <line x1="35" y1="69" x2="21" y2="54" strokeWidth="2.4" />
        <line x1="49" y1="69" x2="63" y2="54" strokeWidth="2.4" />
        <line x1="29" y1="74" x2="16" y2="68" strokeWidth="2.4" />
        <line x1="55" y1="74" x2="68" y2="68" strokeWidth="2.4" />
        <line x1="26" y1="80" x2="16" y2="79" strokeWidth="2.4" />
        <line x1="58" y1="80" x2="68" y2="79" strokeWidth="2.4" />

        {/* Rising Sun Half-Disc */}
        <path
          d="M27 83C27 74.7 33.7 68 42 68C50.3 68 57 74.7 57 83H27Z"
          fill="#C59B33"
          stroke="none"
        />
      </g>
    </svg>
  );
};

interface LockupProps {
  inverted?: boolean;
  className?: string;
}

/**
 * Horizontal SVG + Brand Wordmark lockup for Navbar (adapts cleanly to transparent & solid states).
 */
export const WismaNavbarLogo = ({ inverted = false, className }: LockupProps) => {
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <WismaEmblem className="w-8 h-9 md:w-9 md:h-10" />
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-brand font-medium text-base md:text-lg tracking-[0.1em] uppercase transition-colors",
            inverted ? "text-white" : "text-[#0B1B2E]"
          )}
        >
          Wisma Eldorado
        </span>
        <span className="text-[10px] font-heading font-semibold tracking-[0.26em] uppercase text-[#C59B33] mt-1">
          Waingapu • Sumba
        </span>
      </div>
    </div>
  );
};

/**
 * Stacked SVG lockup for Footer on dark Midnight Navy background.
 */
export const WismaFooterLogo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("inline-flex flex-col items-start", className)}>
      <div className="flex items-center gap-3.5">
        <WismaEmblem className="w-11 h-12" />
        <div className="flex flex-col leading-none">
          <span className="font-brand font-medium text-xl tracking-[0.1em] uppercase text-white">
            Wisma Eldorado
          </span>
          <span className="text-[10px] font-heading font-semibold tracking-[0.2em] uppercase text-[#C59B33] mt-1.5">
            Penginapan &amp; Guest House
          </span>
          <span className="text-[9px] font-heading font-medium tracking-[0.26em] uppercase text-white/65 mt-1">
            Waingapu • Sumba
          </span>
        </div>
      </div>
    </div>
  );
};
