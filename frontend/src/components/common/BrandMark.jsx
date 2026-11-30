import { DEFAULT_PROFILE_IMAGE } from "@/config/profileAssets";

/**
 * Portfolio brand mark: profile portrait inside an animated developer-style tile.
 */
export default function BrandMark({ name = "Khalid Portfolio", showWordmark = true, size = "md", compact = false, className = "" }) {
  const firstName = String(name).split(/\s+/)[0] || name;
  const isPortfolioBrand = name === "Khalid Portfolio";
  const tile = size === "lg" ? "h-12 w-12 text-base" : compact ? "h-8 w-8 text-xs xl:h-10 xl:w-10 xl:text-sm" : "h-10 w-10 text-sm";

  return (
    <span className={`group/brand inline-flex min-w-0 items-center ${compact ? "gap-2 xl:gap-3" : "gap-3"} ${className}`}>
      <span className={`relative grid ${tile} shrink-0 place-items-center overflow-hidden rounded-[0.85rem] text-white shadow-[0_10px_30px_-10px_var(--ds-glow)] transition-transform duration-500 group-hover/brand:-rotate-3`}>
        <span aria-hidden="true" className="absolute inset-0 bg-[conic-gradient(from_140deg,var(--color-primary),var(--color-secondary),var(--color-primary))] transition-transform duration-700 group-hover/brand:rotate-180" />
        <img src={DEFAULT_PROFILE_IMAGE} alt="" className="absolute inset-[2px] h-[calc(100%-4px)] w-[calc(100%-4px)] rounded-[0.72rem] object-cover object-[center_24%]" />
        <span aria-hidden="true" className="absolute inset-[2px] rounded-[0.72rem] bg-gradient-to-t from-slate-950/45 via-transparent to-white/10" />
        <svg aria-hidden="true" viewBox="0 0 48 48" className="brand-mark-art relative h-full w-full" fill="none">
          <g className="origin-center animate-[spin_18s_linear_infinite] motion-reduce:animate-none" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
            <ellipse cx="24" cy="24" rx="20" ry="14" transform="rotate(-32 24 24)" stroke="white" strokeOpacity=".28" strokeWidth=".8" />
            <circle cx="42.2" cy="16.8" r="1.55" fill="white" />
          </g>
          <path d="M17 8v3m7-3v3m7-3v3M17 37v3m7-3v3m7-3v3M8 17h3m-3 7h3m-3 7h3m26-14h3m-3 7h3m-3 7h3" stroke="white" strokeOpacity=".52" strokeWidth="1.25" strokeLinecap="round" />
          <rect x="5.5" y="5.5" width="37" height="37" rx="11" stroke="white" strokeOpacity=".6" strokeWidth="1" />
        </svg>
      </span>
      {showWordmark && (
        <span dir="ltr" className={`min-w-0 truncate font-[var(--font-display)] font-semibold tracking-tight text-[var(--color-text-primary)] ${compact ? "max-[400px]:max-w-[4.5rem] text-[0.84rem] sm:text-[0.95rem] xl:max-w-none xl:text-[1.05rem]" : "text-[1.05rem]"}`}>
          {isPortfolioBrand ? (
            <><span>Khalid</span><span className="ms-1 text-[var(--color-primary)]">Portfolio</span></>
          ) : (
            <>{firstName}<span className="text-[var(--color-primary)]">.</span><span className="ms-1 hidden font-mono text-[0.7rem] font-normal text-[var(--color-text-muted)] 2xl:inline">dev</span></>
          )}
        </span>
      )}
    </span>
  );
}
