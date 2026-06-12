type LogoProps = {
  className?: string;
  monogramClassName?: string;
  wordmark?: boolean;
};

export function Logo({
  className = "",
  monogramClassName = "h-9 w-9",
  wordmark = true,
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        className={monogramClassName}
        aria-hidden="true"
        fill="none"
      >
        <path
          d="M46.5 43.5a16.5 16.5 0 1 1 0-21"
          stroke="currentColor"
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <rect x="28.25" y="12" width="7.5" height="37" fill="currentColor" />
        <rect x="16" y="12" width="32" height="7.5" fill="currentColor" />
      </svg>
      {wordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-lg font-extrabold tracking-wide">
            TRINOVA
          </span>
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.42em] opacity-70">
            Creatives
          </span>
        </span>
      )}
    </span>
  );
}
